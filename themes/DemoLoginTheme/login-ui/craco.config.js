const path = require('path');

module.exports = {
    webpack: {
        configure: (webpackConfig) => {
            webpackConfig.output.filename = 'static/js/[name].js';
            webpackConfig.output.chunkFilename = 'static/js/[name].chunk.js';

            webpackConfig.plugins.forEach((plugin) => {
                if (plugin.constructor.name === 'MiniCssExtractPlugin') {
                    plugin.options.filename = 'static/css/[name].css';
                    plugin.options.chunkFilename = 'static/css/[name].chunk.css';
                }
            });

            return webpackConfig;
        },
    },
};
