const HtmlWebpackPlugin = require('html-webpack-plugin')

function createPages(template, filename, chunks) {
  return new HtmlWebpackPlugin({
    template: template,
    filename: filename,
    minify: false,
    favicon: require.resolve('../src/home/assets/horse.png'),
    chunks: chunks,
  })
}

const htmlPages = [
  createPages('./src/gifts.html', 'gifts.html', ['gifts']),
  createPages('./src/certificate.html', 'certificate.html', ['certificate']),
  createPages('./src/shop.html', 'shop.html', ['shop']),
  createPages('./src/rental.html', 'rental.html', ['rental']),
  createPages('./src/plate.html', 'plate.html', ['plate']),
  createPages('./src/date.html', 'date.html', ['date']),
  createPages('./src/masterclasses.html', 'masterclasses.html', ['masterclasses']),
  createPages('./src/index.html', './index.html', ['index']),
  createPages('./src/pages/articles.html', './pages/articles.html', ['index']),
  createPages('./src/pages/tests.html', './pages/tests.html', ['index']),
  createPages('./src/pages/dictionary.html', './pages/dictionary.html', ['index']),
  createPages('./src/pages/articles/plants.html', './pages/articles/plants.html', ['index']),
  createPages('./src/pages/tests/test1.html', './pages/tests/test1.html', ['index']),
]

module.exports = htmlPages
