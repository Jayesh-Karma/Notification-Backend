import mongoose from "mongoose"
import notification from "../db/schema.js"
import { generateNotifications } from "../utils/generateNotifications.js"

export const generateNotificationService = async () => {
    const notifications = generateNotifications(1000)
    const saveNotification = await notification.insertMany(notifications)
    return saveNotification;
}


export const fetchAllNotifications = async ({
  page = 1,
  limit = 10,
  tab= "All"
}) => {

    const skip = (page - 1) * limit;
    let total;
    let notData;

  if (tab === "Unread") {
     notData = await notification
      .find({ isRead: false })
      .sort({ timestamp: -1 })
      .skip(skip)
      .limit(limit);
    total = await notification.countDocuments({ isRead: false });
  }
  else if (tab === "Read") {
    notData = await notification
      .find({ isRead: true })
      .sort({ timestamp: -1 })
      .skip(skip)
      .limit(limit);
    total = await notification.countDocuments({ isRead: true });
  }
  else{
    notData = await notification
      .find({})
      .sort({ timestamp: -1 })
      .skip(skip)
      .limit(limit);
    total = await notification.countDocuments();
  }
  

  return {
    data: notData,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  };
};

export const getStats = async () => {
    const totalNotifications = await notification.countDocuments({})
    const readed = await notification.countDocuments({isRead: true})
    return {
        total: totalNotifications,
        unread: totalNotifications - readed,
        read: readed
    }
}

export const markAsRead = async (id) => {
  console.log("ID in service:", id);

  const exists = await notification.findOne({_id: id});
  console.log("Exists?", exists);

  const updated = await notification.findByIdAndUpdate(
    id,
    { $set: { isRead: true } },
    { new: true }
  );

  console.log("Updated:", updated);
  return updated;
};




// export const markBulkReads = async (ids) => {
//     const result = await notification.updateMany(
//         { _id: { $in: ids } }, 
//         { $set: { isRead: true } }
//     );
    
//     return result;
// };

export const markBulkReads = async ({ids}) => {
     console.log(ids)
    const mark = await notification.updateMany(
        { _id: { $in: ids } }, 
        { $set: { isRead: true } }
    );
    
    return mark;
};


export const markAllDeletes = async ({ids}) => {
   console.log(ids)
    const objectIds = ids.map(id => new mongoose.Types.ObjectId(id));
    console.log(objectIds)
    const mark = await notification.deleteMany(
        { _id: { $in: objectIds }}
    );
    
    return mark;
};