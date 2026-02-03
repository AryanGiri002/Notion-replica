/** @type {import('next').NextConfig} */
const nextConfig = {
    images:{
        domains: [
            "files.edgestore.dev"
        ]
    },
    webpack: (config) => {
        config.externals.push({
        '@edgestore/react': '@edgestore/react',
        });
        return config;
    },

}

module.exports = nextConfig
