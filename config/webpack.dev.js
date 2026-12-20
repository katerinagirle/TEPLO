const { merge } = require('webpack-merge')
const common = require('./webpack.common.js')
const path = require('path')

module.exports = merge(common, {
  mode: 'development',
  devtool: 'inline-source-map',
  devServer: {
    host: '127.0.0.1',
    port: 8080,
    open: ['/masterclasses.html'],
    static: './dev_build',
  },
  output: {
    path: path.resolve('.', 'dev_build'),
    clean: true,
  },
})
