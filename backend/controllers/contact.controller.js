import contactService from "../services/contact.service.js";

export const create = async (req, res, next) => {
  try {
    const {
      email,
      cno,
      tags
    } = req.body;

    if (!cno) {
      return res.status(400).json({
        success: false,
        message: "Contact number is required"
      });
    }

    const contact = await contactService.createContact({
        email,
        cno,
        tags
      },
      req.workspaceId
    );

    return res.status(201).json({
      success: true,
      message: "Contact created successfully",
      data: contact
    });
  } catch (error) {
    next(error);
  }
};

export const list = async (req, res, next) => {
  try {
    const result = await contactService.getContacts(
      req.workspaceId,
      req.query
    );

    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
};

export const getOne = async (req, res, next) => {
  try {
    const contact = await contactService.getContactById(
      req.params.id,
      req.workspaceId
    );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact not found"
      });
    }

    res.status(200).json({
      success: true,
      data: contact
    });
  } catch (error) {
    next(error);
  }
};

export const update = async (req, res, next) => {
  try {
    const contact = await contactService.updateContact(
      req.params.id,
      req.workspaceId,
      req.body
    );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Contact updated successfully",
      data: contact
    });
  } catch (error) {
    next(error);
  }
};

export const remove = async (req, res, next) => {
  try {
    const contact = await contactService.deleteContact(
      req.params.id,
      req.workspaceId
    );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact not found"
      });
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};