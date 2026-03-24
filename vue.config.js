const { defineConfig } = require('@vue/cli-service')
const PrerenderSPAPlugin = require('prerender-spa-plugin');
const path = require('path');
module.exports = defineConfig({
  transpileDependencies: true,

  chainWebpack: (config) => {
    const imgRule = config.module.rule('images');

    imgRule.use('image-webpack-loader').loader('image-webpack-loader').options({
      mozjpeg: {
        progressive: true,
        quality: 75,
      },
      // Options for other image formats
      optipng: {
        enabled: true, // you can disable the optipng
      },
      pngquant: {
        quality: [0.65, 0.90],
        speed: 4,
      },
      gifsicle: {
        interlaced: false,
      },
      webp: {
        quality: 75,
      },
    });
  },

    devServer: {
      proxy: {
        '/api': {
          target: 'https://app.brevo.com/',
          changeOrigin: true,
          pathRewrite: { '^/api': '' },
        },
      },
    },

    publicPath: '/',
    outputDir: 'dist',
    pages: {
      index: {
        entry: 'src/main.js',
        template: 'public/index.html',
        filename: 'index.html',
        title: 'Hanga PitchFest - Largest Tech Event in Rwanda',
        meta: {
          description: 'Hanga PitchFest: The Largest In-person Technology Event in Rwanda.',
        }
      
      }}

})

