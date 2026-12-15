export default {
 reactStrictMode:false,
 devIndicators:false,
 experimental:{webpackBuildWorker:true,cpus:4,parallelServerCompiles:true,parallelServerBuildTraces:true},
 distDir:process.env.NODE_ENV==='development'?'.next-dev':'.next',
 async rewrites(){
  const apiOrigin=(process.env.GRID_API_ORIGIN||'http://127.0.0.1:4000').replace(/\/$/,'')
  return [{source:'/api/v1/:path*',destination:`${apiOrigin}/api/v1/:path*`}]
 }
}
