import React, { useEffect, useState } from "react";
import JoditEditor from "jodit-react";
import { useDispatch, useSelector } from "react-redux";
import { setTitle } from "../../../redux/themeSlice";
import { editPrivacyPolicy, getPrivacyData } from "../../helper/CallApis";
import useColors from '../../helper/Colors';
import { motion } from "framer-motion";
import { FiChevronDown, FiSave, FiLoader } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const PrivacyPolicy = () => {
    const mode = useSelector((state) => state.Theme.themeMode);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const colors = useColors();
    const [allData, setAllData] = useState({});
    const [isStateChange, setIsStateChange] = useState(false);
    const [formData, setFormData] = useState({ id: "", description: "" });
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const config = {
        height: 450,
        toolbar: true,
        toolbarAdaptive: false,
        buttons: [
            'bold', 'italic', 'underline', 'strikethrough', '|',
            'align', 'ul', 'ol', 'outdent', 'indent', '|',
            'font', 'fontsize', 'brush', 'paragraph', '|',
            'image', 'table', 'link', '|',
            'undo', 'redo', '|',
            'hr', 'eraser', 'fullsize'
        ],
        style: {
            background: mode === 'dark' ? colors.bgMain : '#ffffff',
            color: mode === 'dark' ? colors.text : '#1a1a1a',
        },
        theme: mode === 'dark' ? 'dark' : 'default',
    };

    const update_privacy_options = [
        { label: "Select content type", value: "", id: 0 },
        { label: "Terms & Conditions", value: "TermsAndConditions", id: 1 },
        { label: "Privacy Policy", value: "PrivacyPolicy", id: 2 },
        { label: "Help Center", value: "Help", id: 3 }
    ];

    const handleStateChange = () => setIsStateChange(true);

    const decodeBufferData = (bufferData) => {
        if (bufferData && bufferData.type === "Buffer" && Array.isArray(bufferData.data)) {
            const uintArray = new Uint8Array(bufferData.data);
            const decoder = new TextDecoder("utf-8");
            return decoder.decode(uintArray);
        }
        return "";
    };

    const handleChange = (e) => {
        setIsStateChange(true);
        const { name, value } = e.target;

        if (name === "selectprivacy") {
            const selectedOption = update_privacy_options.find(option => option.value === value);
            if (selectedOption) {
                const dataKey = selectedOption.value;
                const selectedItem = allData[dataKey];
                let descriptionText = "";

                if (selectedItem) descriptionText = decodeBufferData(selectedItem);

                setFormData({
                    id: selectedOption.id,
                    description: descriptionText,
                });
            } else {
                setFormData({ id: "", description: "" });
            }
        }
    };

    const handleSubmit = async () => {
        if (!isStateChange || !formData.id || isLoading) return;
        setIsSubmitting(true);
        try {
            await editPrivacyPolicy(formData, navigate);
            setIsStateChange(false);
        } catch (error) {
        } finally {
            setIsSubmitting(false);
        }
    };

    async function getData() {
        setIsLoading(true);
        try {
            const res = await getPrivacyData(navigate);
            if (res) {
                setAllData(res);
            } else {
                setAllData({});
            }
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        getData();
        dispatch(setTitle({ title: "Settings", subTitle: "Content Management" }));
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className={`w-full  p-4 bg-bg transition-colors duration-300 ease-in-out`}
        >
            <div className="max-w-5xl mx-auto">
                <div className="mb-4">
                    <h1 className={`md:text-3xl text-2xl font-bold mb-2 ${mode === 'dark' ? 'text-white' : 'text-gray-800'}`}>
                        Content Management
                    </h1>
                    <p className={`text-sm ${mode === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                        Manage your website's legal and help content
                    </p>
                </div>

                <motion.div
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className={`p-6 rounded-xl shadow-lg mb-8 ${mode === 'dark' ? 'bg-zinc-800' : 'bg-white'} border ${mode === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}
                >
                    <div className="mb-6">
                        <label htmlFor="select-privacy" className={`block text-sm font-medium mb-3 ${mode === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                            Content Type
                        </label>
                        <div className="relative">
                            <select
                                id="select-privacy"
                                className={`block w-full py-3 px-4 pr-10 rounded-lg border appearance-none focus:outline-none focus:ring-2 focus:ring-primary transition-all ${mode === 'dark'
                                    ? 'bg-zinc-700 text-gray-200 border-gray-600 hover:border-gray-500'
                                    : 'bg-white text-gray-900 border-gray-300 hover:border-gray-400'
                                    }`}
                                name="selectprivacy"
                                onChange={handleChange}
                                value={
                                    update_privacy_options.find(option => option.id === formData.id)?.value || ""
                                }
                                disabled={isLoading}
                            >
                                {update_privacy_options.map((item) => (
                                    <option key={item.id} value={item.value} disabled={item.value === ""}>
                                        {item.label}
                                    </option>
                                ))}
                            </select>
                            <div className={`pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 ${mode === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                                <FiChevronDown className="h-5 w-5" />
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className={`block text-sm font-medium mb-3 ${mode === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                            Content Editor
                        </label>
                        {isLoading ? (
                            <div className={`flex flex-col items-center justify-center h-64 rounded-lg ${mode === 'dark' ? 'bg-zinc-700' : 'bg-gray-100'}`}>
                                <FiLoader className={`animate-spin h-8 w-8 mb-3 ${mode === 'dark' ? 'text-gray-500' : 'text-gray-400'}`} />
                                <p className={`text-sm ${mode === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Loading content...</p>
                            </div>
                        ) : (
                            <div className={`rounded-lg overflow-hidden border ${mode === 'dark' ? 'border-gray-700' : 'border-gray-300'}`}>
                                <JoditEditor
                                    config={{
                                        ...config,
                                        events: {
                                            focus: handleStateChange,
                                        }
                                    }}
                                    name="description"
                                    value={formData.description}
                                    onBlur={(newContent) => {
                                        setFormData((prevState) => ({
                                            ...prevState,
                                            description: newContent,
                                        }));
                                        handleStateChange();
                                    }}
                                />
                            </div>
                        )}
                    </div>

                    <div className="flex justify-end mt-6">
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all duration-300 ease-in-out
                                ${!isStateChange || !formData.id || isLoading
                                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                    : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg'
                                }`}
                            onClick={handleSubmit}
                            disabled={!isStateChange || !formData.id || isLoading || isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <FiLoader className="animate-spin h-5 w-5 mr-2" />
                                    Saving...
                                </>
                            ) : (
                                <>
                                    <FiSave className="h-5 w-5 mr-2" />
                                    Save Changes
                                </>
                            )}
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default PrivacyPolicy;