export default {
  input: 'src/index.js',
  output: {
    file: 'dist/bundle.js',
    format: 'iife', // 关键！立即执行函数表达式 (适合浏览器直接运行)
    name: 'MrUtils', // 关键！这是你在油猴脚本中访问的全局变量名 window.MyUtils
    sourcemap: false // 生产环境可以关闭，开发环境建议开启
  }
}
