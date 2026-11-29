/**
 * Where a pasted block lands, as in Google Sheets / Excel: a selection that
 * is an exact multiple of the block (including a single value into any
 * range) is filled by repeating it; otherwise the block is pasted once from
 * the selection's top-left cell. Either way it's cut off at the table's last
 * row/column (rows are never added).
 *
 * @param {string[][]} block parsed clipboard rows (may differ in length)
 * @param {{rowStart:number,rowEnd:number,colStart:number,colEnd:number}} range selection
 * @param {number} rowCount rows in the table
 * @param {number} colCount columns in the table
 * @returns {{height:number,width:number,valueAt:(r:number,c:number)=>string}}
 */
export function planPaste(block, range, rowCount, colCount) {
    const blockHeight = block.length;
    const blockWidth = Math.max(...block.map((row) => row.length));
    const selHeight = range.rowEnd - range.rowStart + 1;
    const selWidth = range.colEnd - range.colStart + 1;
    const tile = selHeight % blockHeight === 0 && selWidth % blockWidth === 0;

    return {
        height: Math.max(0, Math.min(tile ? selHeight : blockHeight, rowCount - range.rowStart)),
        width: Math.max(0, Math.min(tile ? selWidth : blockWidth, colCount - range.colStart)),
        valueAt: (r, c) => block[r % blockHeight][c % blockWidth] ?? '',
    };
}
