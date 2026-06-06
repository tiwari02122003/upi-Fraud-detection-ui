import React, { useRef } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import './FileUploader.css';
import config from '../config/api.config';  

function FileUploader({ onUploadSuccess }) {
  const fileInputRef = useRef(null);

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    try {
      toast.info('Uploading transactions...');
      
      const response = await axios.post(
        `${config.TRANSACTION_SERVICE_URL}/api/transactions/upload`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      toast.success(response.data);
      onUploadSuccess();
      
    } catch (error) {
      toast.error('Failed to upload file: ' + error.message);
      console.error('Upload error:', error);
    }

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="file-uploader">
      <label htmlFor="file-input" className="upload-button">
        📁 Choose JSON File
      </label>
      <input
        ref={fileInputRef}
        id="file-input"
        type="file"
        accept=".json,application/json"
        onChange={handleFileUpload}
        style={{ display: 'none' }}
      />
      <p className="upload-hint">Upload a JSON file with UPI transactions</p>
    </div>
  );
}

export default FileUploader;