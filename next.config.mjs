/** @type {import('next').NextConfig} */
const nextConfig = {
  redirects: async () => {
    // City pages we retired in favor of genuine local pages near Philadelphia.
    const retiredCities = ["new-york", "los-angeles", "chicago", "miami"];
    return retiredCities.flatMap((city) => [
      {source: `/custom-website-development/${city}`, destination: "/services/custom-website-development", permanent: true},
      {source: `/seo/${city}`, destination: "/services/seo", permanent: true},
    ]);
  },
};

export default nextConfig;
