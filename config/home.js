// Include the already-built home page without changing the course template.
const fs = require('fs')
const path = require('path')
const root = path.resolve('src/home')
module.exports = {
  apply(compiler) {
    compiler.hooks.thisCompilation.tap('Home', (compilation) => {
      compilation.hooks.processAssets.tap('Home', () => {
        for (const file of fs.readdirSync(root, { recursive: true })) {
          const source = path.join(root, file)
          if (fs.statSync(source).isFile()) {
            compilation.fileDependencies.add(source)
            compilation.emitAsset(
              'home/' + file.split(path.sep).join('/'),
              new compiler.webpack.sources.RawSource(fs.readFileSync(source)),
            )
          }
        }
      })
    })
  },
}
