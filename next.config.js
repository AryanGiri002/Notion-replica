/** @type {import('next').NextConfig} */
const nextConfig = {
    images:{
        domains: [
            "files.edgestore.dev"
        ]
    },
    webpack: (config, _options) => {
        // Workaround for https://github.com/webpack/webpack/issues/17711
        config.optimization.innerGraph = false;
        return config;
    }

}

module.exports = nextConfig
