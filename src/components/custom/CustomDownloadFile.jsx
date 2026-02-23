import React, { memo } from "react";
import * as XLSX from "xlsx";
import { getIcon } from "../helper/Helper";
import { useSelector } from "react-redux";
const CustomDownloadFile = ({ data, filename }) => {
    const downloadExcel = (data, filename = "pray-humanity") => {
        const worksheet = XLSX.utils.json_to_sheet(data);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, filename);
        XLSX.writeFile(workbook, `${filename}.xlsx`);
    };
    const themeMode = useSelector((state) => state.Theme.themeMode);
    const darkMode = themeMode === 'dark' ? true : false;
    return (
        <>
            <button
                onClick={() => downloadExcel(data, filename)}
                class={`rounded-full h-[42px] px-6 py-2 flex items-center justify-center gap-2
              text-gray-500 border border-gray-200
            ${darkMode ? 'bg-[#404040] text-white border-none' : 'bg-gray-50'}
           shadow-sm hover:shadow-lg transition-all duration-200 ease-in-out
           focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 italic`}
            >
                {getIcon("MdOutlineFileDownload", "MaterialIcons", 22, '')}
                <span class="mt-0.5 font-medium">Export</span>
            </button>
        </>
    );
};

export default memo(CustomDownloadFile);