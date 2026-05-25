/**
 * Created by Domon on 17/4/18.
 * 入口文件：逐字节读取输入文件，使用自适应哈夫曼编码压缩后写入输出文件
 */

import fs from 'fs'
import HuffCoder from './AdaptiveHuff'

const coder = new HuffCoder()  // 创建自适应哈夫曼编码器实例
const rs = fs.createReadStream('./static/input.txt')   // 创建输入文件的可读流
const ws = fs.createWriteStream('./static/output.txt') // 创建输出文件的可写流

// 监听可读事件，每次读取 1 个字节并编码后写入输出流
rs.on('readable', function () {
  for (let chunk; chunk = rs.read(1); ws.write(coder.encode(chunk.toString()))) {}
})
