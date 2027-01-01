import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/UserSchema.js";
import Workspace from "../models/WorkspaceSchema.js";
import WorkspaceUser from "../models/WorkspaceUserSchema.js";
import ApiError from "../utils/apierror.util.js";

export const registerUser = async ({
    email,
    password,
    workspaceName = "My Workspace"
}) => {
    if (!email || !password) {
        throw new ApiError("Email & password are required");
    }
    if (password.length < 8) {
        throw new ApiError("Password must be at least 8 characters");
    }

    const convertedEmail = email.toLowerCase().trim();
    const existing = await User.findOne({
        email: convertedEmail
    });
    if (existing) {
        throw new ApiError("Email is already registered");
    }

    const user = await User.create({
        email: convertedEmail,
        password: await bcrypt.hash(password, 10)
    });
    const workspace = await Workspace.create({
        wname: workspaceName
    });
    await WorkspaceUser.create({
        uid: user._id,
        wid: workspace._id,
        role: "Admin",
        status: "Active"
    });

    return loginUser(convertedEmail, password);
};

export const loginUser = async (email, password) => {
    if (!email || !password) {
        throw new ApiError("Email & password are required.");
    }

    const user = await User.findOne({
        email: email.toLowerCase().trim(),
        isActive: true
    }, {
        password: 1
    });

    if (!user || !(await bcrypt.compare(password, user.password))) {
        throw new ApiError("Invalid email or password");
    }

    const memberships = await WorkspaceUser.find({
        uid: user._id,
        status: "Active"
    }).sort({
        createdAt: 1
    });

    if (!memberships.length) {
        throw new ApiError("No Active workspace.");
    }

    const membership = memberships[0];
    const workspace = await Workspace.findById(membership.id);

    const payload = {
        uid: user._id.toString(),
        email: user.email,
        workspaceId: membership.wid.toString(),
        role: membership.role
    };
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN
    });

    return {
        Token: token,
        user: {
            id: user._id,
            email: user.email,
            role: membership.role
        },
        workspace: {
            id: workspace?._id,
            name: workspace?.wname,
            role: membership?.role
        },
        workspaces: (await Promise.all(memberships.map(async item => {
            const current = await Workspace.findById(item.wid);
            return current ? {
                id: current._id,
                name: current.name,
                role: item.role
            } : null
        }))).filter(Boolean)
    };
};

export const getProfile = async (uid) => {
    if (!uid) {
        throw new ApiError("User ID is required.");
    }

    const user = await User.findById(uid);
    if (!user) {
        throw new ApiError("User not found.");
    }

    const memberships = await WorkspaceUser.find({
        uid: user._id,
        status: "Active"
    }).sort({
        createdAt: 1
    });

    if (!memberships.length) {
        throw new ApiError("No Active workspace.");
    }

    const membership = memberships[0];
    const workspace = await Workspace.findById(membership.wid);

    return {
        _id: user._id,
        email: user.email,
        isActive: user.isActive,
        workspace: workspace ? {
            _id: workspace._id,
            wname: workspace.wname
        } : null,
        membership: membership ? {
            wid: membership.wid,
            role: membership.role
        } : null,
        memberships: memberships.map(item => ({
            wid: item.wid,
            role: item.role
        }))
    };
};

export const deleteUser = async (email) => {
    if (!email) {
        throw new ApiError("Email is required.");
    }

    const user = await User.findOne({
        email: email.toLowerCase().trim()
    });

    if (!user) {
        throw new ApiError("User not found.");
    }

    await WorkspaceUser.deleteMany({
        uid: user._id
    });
    await User.deleteOne({
        _id: user._id
    });

    return {
        message: "Account deleted successfully."
    };
}