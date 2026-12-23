const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ExcelJS = require('../vendor/exceljs.min.js');

function createApp() {
    const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
    const script = html.match(/<script>\s*([\s\S]*?)<\/script>/)[1];
    const messages = [];
    const storage = {};
    const context = vm.createContext({
        ExcelJS, Date, Blob, setTimeout, URL,
        alert: message => messages.push(message),
        document: { addEventListener() {} },
        localStorage: {
            setItem(key, value) { storage[key] = value; },
            getItem(key) { return storage[key] || null; }
        }
    });
    const app = vm.runInContext(`${script}\napp`, context);
    app.render = () => {};
    return { app, messages, storage };
}

async function fileFor(rows) {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('製程');
    rows.forEach(row => sheet.addRow(Array.from(row)));
    const buffer = await workbook.xlsx.writeBuffer();
    return { name: 'processes.xlsx', size: buffer.byteLength, arrayBuffer: async () => buffer };
}

test('imports multiple processes and persists station order and times', async () => {
    const { app, storage } = createApp();
    const file = await fileFor([
        app.excelHeaders,
        ['A', 2, '2026-02-01 08:00', '組裝', 60],
        ['A', 2, '2026-02-01 08:00', '檢驗', 30],
        ['B', 1, new Date(Date.UTC(2026, 1, 2, 9, 30)), '站點', 90]
    ]);
    const input = { files: [file], value: 'processes.xlsx' };
    await app.importExcel(input);
    assert.equal(app.processes.length, 2);
    assert.deepEqual(Array.from(app.processes[0].steps, step => step.name), ['組裝', '檢驗']);
    assert.equal(app.calculateTimeline(app.processes[0]).total_duration_minutes, 3);
    assert.equal(app.processes[1].input_time.getHours(), 9);
    assert.equal(JSON.parse(storage.productionLineData).length, 2);
    assert.equal(input.value, '');
});

test('rejects invalid rows without saving any of the workbook', async () => {
    const { app, messages, storage } = createApp();
    const file = await fileFor([
        app.excelHeaders,
        ['A', 2, '2026-02-01 08:00', '組裝', 60],
        ['A', 3, '2026-02-01 08:00', '檢驗', 30]
    ]);
    await app.importExcel({ files: [file], value: 'processes.xlsx' });
    assert.equal(app.processes.length, 0);
    assert.equal(storage.productionLineData, undefined);
    assert.match(messages[0], /第 3 列/);
});

test('rejects invalid dates and escapes imported names', async () => {
    const { app, messages } = createApp();
    const file = await fileFor([
        app.excelHeaders,
        ['A', 2, '2026-02-30 08:00', '組裝', 60]
    ]);
    await app.importExcel({ files: [file], value: 'processes.xlsx' });
    assert.equal(app.processes.length, 0);
    assert.match(messages[0], /第 2 列/);
    assert.equal(app.escapeHtml('<img src="x">'), '&lt;img src=&quot;x&quot;&gt;');
});

test('prefers the import sheet in a weekly-schedule workbook', async () => {
    const { app } = createApp();
    const workbook = new ExcelJS.Workbook();
    workbook.addWorksheet('74AB 週排程').addRow(['Process: 74AB']);
    const importSheet = workbook.addWorksheet('匯入資料');
    importSheet.addRow(Array.from(app.excelHeaders));
    importSheet.addRow(['74AB', 100, '2026-01-08 08:00', 'coldplate-etching', 900]);
    const buffer = await workbook.xlsx.writeBuffer();
    const file = { name: 'schedule.xlsx', size: buffer.byteLength, arrayBuffer: async () => buffer };

    await app.importExcel({ files: [file], value: 'schedule.xlsx' });
    assert.equal(app.processes.length, 1);
    assert.equal(app.processes[0].name, '74AB');
    assert.equal(app.processes[0].steps[0].name, 'coldplate-etching');
});
