export function successResponse(data: any) {
  return {
    success: true,
    data,
    timestamp: new Date().toISOString()
  };
}

export function errorResponse(error: any) {
  return {
    success: false,
    error: {
      code: error.code || "INTERNAL_ERROR",
      message: error.message,
      statusCode: error.statusCode || 500,
      details: error.details || {}
    },
    timestamp: new Date().toISOString()
  };
}
