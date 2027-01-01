import * as authService from "../services/auth.service.js";

export const register = async (req, res, next) => {
    try {
        const result = await authService.registerUser(req.body);
        res.status(201).json({
            success: true,
            message: "Account created.",
            data: result
        });
    } catch (err) {
        next(err);
    }
}

export const login = async (req, res) => {
    try {
        const result = await authService.loginUser(req.body.email, req.body.password);
        res.status(200).json({
            success: true,
            data: result
        });
    } catch (err) {
        next(err)
    }
};

export const logout = async (req, res) => {
    res.status(200).json({
        success: true,
        message: "logouted."
    });
};

export const profile = async (req, res) => {
    res.status(200).json({
        success: true,
        data: {
            id: req.user.uid,
            email: req.user.email,
            role: req.user.role,
            workspaceId: req.user.workspaceId
        }
    });
};

export const delete1 = async (req, res) => {
    try {
        await authService.deleteUser(req.body.email);
        res.status(200).json({
            success: true,
            message: "Account deleted."
        });
    } catch (err) {
        next(err);
    }
};