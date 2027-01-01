import * as authService from "../services/auth.service.js";

export const register = async (req, res) => {
    try {
        const result = await authService.registerUser(req.body);
        res.status(201).json({
            success: true,
            message: "Account created.",
            data: result
        });
    } catch (err) {
        res.status(409).json({
            status: false,
            message: "Email Already Exist."
        })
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
        console.log(err.message);
        res.status(400).json({
            success: false,
            message: err.message
        })
    }
};

export const logout = async (req, res) => {
    res.status(200).json({
        success: true,
        message: "logouted."
    });
};

export const profile = async (req, res, next) => {
    try {
        const profileinfo = await authService.getProfile(req.user.uid);
        return res.status(200).json({
            success: true,
            data: {
                id: profileinfo._id,
                email: profileinfo.email,
                isActive: profileinfo.isActive,
                Workspace: {
                    id: profileinfo.workspace?._id,
                    name: profileinfo.workspace?.wname,
                    role: profileinfo.membership?.role
                },
                workspaces: (await Promise.all(profileinfo.memberships.map(async item => {
                    const current = await Workspace.findById(item.wid);
                    return current ? {
                        id: current._id,
                        name: current.wname,
                        role: item.role
                    } : null;
                }))).filter(item => item !== null)
            }
        });
    } catch (err) {
        res.status(404).json({
            success: false,
            message: "Not Exist."
        })
        next(err);
    }
};

export const delete1 = async (req, res, next) => {
    try {
        await authService.deleteUser(req.body.email);
        res.status(200).json({
            success: true,
            message: "Account deleted."
        });
    } catch (err) {
        res.status(404).json({
            success: false,
            message: "Not Exist."
        })
        next(err);
    }
};