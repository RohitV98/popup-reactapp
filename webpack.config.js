const path = require('path');

module.exports = {
  entry: './src/components/Popup.jsx',
  output: {
    path: path.resolve(__dirname, 'public'),
    filename: 'popup.bundle.js',
    library: 'Popup',
    libraryTarget: 'umd',
    globalObject: 'window',
  },
  module: {
    rules: [
      {
        test: /\.jsx?$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env', '@babel/preset-react'],
          },
        },
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader', 'postcss-loader'],
      },
    ],
  },
  resolve: {
    extensions: ['.js', '.jsx'],
  },
  externals: {
    react: 'React',
    'react-dom': 'ReactDOM',
    'react-router-dom': 'ReactRouterDOM',
  },
};