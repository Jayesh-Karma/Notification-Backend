import { fetchAllNotifications, generateNotificationService, getStats, markAllDeletes, markAsRead, markBulkReads } from "./notifications.services.js"

export const generateNotificationController = async(req, res) => {
    try {
        const generate = await generateNotificationService();
        console.log(generate)
        return res.status(200).json({
            success: true,
            message: "Mock Notifications are Stored in DB"
        })
    } catch (error) {
        console.log(error)
        return res.status(400).json({
            success: false,
            message: "Generation failed"
        })
        
    }
} 
export const getNotificationsStats = async(req, res) => {
    try {
        const stats = await getStats()
        console.log(stats)
        return res.status(200).json({
            success: true,
            stats: stats,
            message: "Notifications stats sended successfully"
        })
    } catch (error) {
        console.log(error)
        return res.status(400).json({
            success: false,
            message: "Generation failed"
        })
        
    }
} 

export const markNotificationsAsRead = async(req, res) => {
    try {
        const id = req.params.id
        console.log("id", id)
        const marks = await markAsRead(id)
        console.log(marks)
        return res.status(200).json({
            success: true,
            message: "Marked as Read"
        })
    } catch (error) {
        console.log(error)
        return res.status(400).json({
            success: false,
            message: "Generation failed"
        })
        
    }
} 



export const bulkReadController = async(req, res) => {
    try {
        const ids = req.body
    
        const markAll = await markBulkReads(ids)
        console.log(markAll)

        return res.status(200).json({
            success: true,
            message: "Marked as Read"
        })
    } catch (error) {
        console.log(error)
        return res.status(400).json({
            success: false,
            message: "Generation failed"
        })
        
    }
} 


export const bulkDelete = async(req, res) => {
    try {
        const ids = req.body
        
        const markAll = await markAllDeletes(ids)
        console.log(markAll)

        return res.status(200).json({
            success: true,
            message: "Deleted the selcted notifications"
        })
    } catch (error) {
        console.log(error)
        return res.status(400).json({
            success: false,
            message: "Generation failed"
        })
        
    }
} 

export const allNotifications = async (req, res) => {
    try {
        const {page, limit, tab} = req.query
        const notifications = await fetchAllNotifications({page, limit, tab})
        return res.status(200).json({
            success: true,
            notifications
        })
    } catch (error) {
        console.log(error)
        return res.status(400).json({
            success: false,
            message: "Generation failed"
        })
        
    }
}