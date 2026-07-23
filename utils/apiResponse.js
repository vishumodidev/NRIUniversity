const successResponse = (message, data = null) => {

    return { success: true, message, data }
}

const errorResponse = (message, data = null) => {
    return { success: false, message, data }
}

module.exports = { successResponse, errorResponse }