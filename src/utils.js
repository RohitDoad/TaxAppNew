export const formatCurrency = (val) => {
  if (!val) return '';
  const num = Number(val.toString().replace(/,/g, ''));
  if (isNaN(num)) return '';
  return new Intl.NumberFormat('en-IN').format(num);
};

export const parseNumber = (val) => {
  if (!val) return 0;
  const num = Number(val.toString().replace(/,/g, ''));
  return isNaN(num) ? 0 : num;
};

export function fmt(num) {
  if (num === null || num === undefined || isNaN(Number(num))) return '₹0';
  return '₹' + Number(num).toLocaleString('en-IN');
}

export function toNum(val) {
  const n = Number(val);
  return isNaN(n) ? 0 : n;
}

export function fmtNum(num) {
  const n = Number(num);
  if (!n || isNaN(n)) return '0';
  return n.toLocaleString('en-IN');
}

export function calc80CTotal(data) {
  if (!data || !data.has80CItems || !data.investments80C) return 0;
  return data.has80CItems.reduce((acc, id) => acc + (Number(data.investments80C[id]) || 0), 0);
}
