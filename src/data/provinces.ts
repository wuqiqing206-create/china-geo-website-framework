export interface Province {
  code: string
  name: string
  region: '华北' | '东北' | '华东' | '华中' | '华南' | '西南' | '西北'
  capital: string
}

/** Placeholder dataset — extend with full administrative divisions and geometry. */
export const provinces: Province[] = [
  { code: 'BJ', name: '北京市', region: '华北', capital: '北京' },
  { code: 'TJ', name: '天津市', region: '华北', capital: '天津' },
  { code: 'HE', name: '河北省', region: '华北', capital: '石家庄' },
  { code: 'SH', name: '上海市', region: '华东', capital: '上海' },
  { code: 'JS', name: '江苏省', region: '华东', capital: '南京' },
  { code: 'ZJ', name: '浙江省', region: '华东', capital: '杭州' },
  { code: 'GD', name: '广东省', region: '华南', capital: '广州' },
  { code: 'SC', name: '四川省', region: '西南', capital: '成都' },
  { code: 'SN', name: '陕西省', region: '西北', capital: '西安' },
  { code: 'LN', name: '辽宁省', region: '东北', capital: '沈阳' },
]
