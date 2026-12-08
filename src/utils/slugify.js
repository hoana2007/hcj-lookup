/**
 * Chuyển một chuỗi bất kỳ thành slug thân thiện URL.
 * Ví dụ: "Array.prototype.map()" -> "arrayprototypemap".
 */
export function slugify(input = '') {
  return String(input)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Tạo id mục lục từ tiêu đề, giữ các từ tiếng Việt. */
export function anchorId(input = '') {
  return String(input)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');
}
