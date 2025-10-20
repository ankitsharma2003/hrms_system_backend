import { addAdminThemeModel, getAdminThemeByIdModel, getAdminThemeModel, updateAdminThemeModel } from "../models/AdminThemeManageModel.js";

export const addAdminTheme = async (req, res) => {
    try {
        const { theme_background, theme_primary_color, theme_navigation_header, theme_header, theme_sidebar, header_layout, header_position, header_sidebar, header_sidebar_position, content_body_font, content_container } = req.body;

        const values = {
            theme_background, 
            theme_primary_color, 
            theme_navigation_header, 
            theme_header, 
            theme_sidebar, 
            header_layout, 
            header_position, 
            header_sidebar, 
            header_sidebar_position, 
            content_body_font, 
            content_container
        }

        await addAdminThemeModel(values);
        return res.status(200).json({ success : true, message : "Theme added successfully." })
    } catch (err) {
        console.log('error', err.message);
        return res.status(500).json({ success : false, message : "Internal Server Error", error : err.message })
    }
}

export const updateAdminTheme = async (req, res) => {
    try {
        const {
            admin_theme_id,
            theme_background,
            theme_primary_color,
            theme_navigation_header,
            theme_header,
            theme_sidebar,
            header_layout,
            header_position,
            header_sidebar,
            header_sidebar_position,
            content_body_font,
            content_container
        } = req.body;

        if (!admin_theme_id) {
            return res.status(400).json({ success: false, message: "admin_theme_id is required" });
        }

        const existingTheme = await getAdminThemeByIdModel(admin_theme_id);
        console.log('existingTheme', existingTheme)

        if (!existingTheme) {
            return res.status(404).json({ success: false, message: "Theme not found" });
        }

        const values = {
            theme_background: theme_background || existingTheme.theme_background,
            theme_primary_color: theme_primary_color || existingTheme.theme_primary_color,
            theme_navigation_header: theme_navigation_header || existingTheme.theme_navigation_header,
            theme_header: theme_header || existingTheme.theme_header,
            theme_sidebar: theme_sidebar || existingTheme.theme_sidebar,
            header_layout: header_layout || existingTheme.header_layout,
            header_position: header_position || existingTheme.header_position,
            header_sidebar: header_sidebar || existingTheme.header_sidebar,
            header_sidebar_position: header_sidebar_position || existingTheme.header_sidebar_position,
            content_body_font: content_body_font || existingTheme.content_body_font,
            content_container: content_container || existingTheme.content_container,
        };

        const affectedRows = await updateAdminThemeModel(admin_theme_id, values);

        if (affectedRows === 0) {
            return res.status(200).json({ success: true, message: "No changes made." });
        }

        return res.status(200).json({ success: true, message: "Theme updated successfully." });

    } catch (err) {
        console.log('error', err.message);
        return res.status(500).json({ success: false, message: "Internal Server Error", error: err.message });
    }
};



export const getAdminTheme = async (req, res) => {
    try {
        const result = await getAdminThemeModel();
        if(result.length === 0 || !result) {
            return res.status(200).json({ success : true, message : "Data not found.", data : []  })
        }
        return res.status(200).json({ success : true, message : "Data fetched Successfully", data : result  })
    } catch (err) {
        console.log('error', err.message);
        return res.status(500).json({ success : false, message : "Internal Server Error", error : err.message })
    }
}

export const getAdminThemeById = async (req, res) => {
    try {
        const { admin_theme_id } = req.params;

        if(!admin_theme_id) {
            return res.status(400).json({ success : false, message : "admin_theme_id is required." })
        }

        const result =  await getAdminThemeByIdModel(admin_theme_id);

        if(!result) {
            return res.status(200).json({ success : true, message : "Data not found.", data : []  })
        }

        return res.status(200).json({ success : true, message : "Data fetched Successfully", data : result  })
    } catch (err) {
        console.log('error', err.message);
        return res.status(500).json({ success : false, message : "Internal Server Error", error : err.message })
    }
}