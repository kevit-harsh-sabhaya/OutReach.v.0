import Contact from "../models/ContactSchema.js";

export const createContact = async (data, wid) => {
  const contact = await Contact.create({
    ...data,
    wid
  });

  return contact;
};

export const getContacts = async (wid, query) => {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(query.limit) || 10));

  const filter = {
    wid,
    isActive: true
  };

  if (query.search) {
    const search = query.search.trim();

    filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
      { cno: { $regex: search, $options: "i" } }
    ];
  }

  const [items, total] = await Promise.all([
    Contact.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),

    Contact.countDocuments(filter)
  ]);

  return {
    items,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit)
  };
};

export const getContactById = async (id, wid) => {
  return Contact.findOne({
    _id: id,
    wid,
    isActive: true
  });
};

export const updateContact = async (id, wid, data) => {
  return Contact.findOneAndUpdate(
    { _id: id, wid, isActive: true },
    { $set: data },
    { new: true, runValidators: true }
  );
};

export const deleteContact = async (id, wid) => {
  return Contact.findOneAndUpdate(
    { _id: id, wid, isActive: true },
    { $set: { isActive: false } },
    { new: true }
  );
};