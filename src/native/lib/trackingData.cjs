function applyLocation(rows,point){return rows.map(row=>row.employeeId===point.employeeId?{...row,...point,status:Number(point.speedMetresPerSecond||0)<0.5?'stationary':'live'}:row)}
module.exports={applyLocation}
