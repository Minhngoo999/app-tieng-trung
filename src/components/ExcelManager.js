import React, { useState } from 'react';
import { Upload, Download, RefreshCw, FileText, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const ExcelManager = ({ onDataUpdate }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [currentFile, setCurrentFile] = useState(null);
  const [dataStats, setDataStats] = useState(null);

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
      toast.error('Vui lòng chọn file Excel (.xlsx hoặc .xls)');
      return;
    }

    setIsLoading(true);
    setCurrentFile(file);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:5000/api/upload-excel', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      
      if (data.success) {
        setDataStats({
          totalWords: data.count,
          lastUpdated: new Date().toLocaleString('vi-VN')
        });
        
        // Fetch updated data
        const vocabResponse = await fetch('http://localhost:5000/api/vocabulary');
        const vocabData = await vocabResponse.json();
        onDataUpdate(vocabData);
        
        toast.success(`Đã tải ${data.count} từ vựng từ file Excel! 📚`);
      } else {
        toast.error(data.error || 'Có lỗi khi xử lý file Excel');
      }
    } catch (error) {
      console.error('Error uploading file:', error);
      toast.error('Có lỗi khi upload file Excel');
    } finally {
      setIsLoading(false);
    }
  };

  const downloadTemplate = () => {
    const template = [
      ['STT', 'Dịch nghĩa', 'Chữ viết', 'Phiên âm', 'Note'],
      ['1', 'số một', '一', 'yi1', 'số đếm'],
      ['2', 'bạn', '你', 'ni3', 'xưng hô'],
      ['3', 'tốt', '好', 'hao3', 'tính từ'],
      ['4', 'cảm ơn', '谢谢', 'xie4xie', 'lịch sự'],
      ['5', 'nước', '水', 'shui3', 'đồ uống']
    ];

    const csvContent = template.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'vocabulary_template.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="excel-manager fade-in">
      <div className="manager-header">
        <h2>Quản Lý Dữ Liệu Excel</h2>
        <p>Tải file Excel chứa từ vựng tiếng Trung của bạn</p>
      </div>

      <div className="upload-section">
        <div className="upload-area">
          <input
            type="file"
            accept=".xlsx,.xls"
            onChange={handleFileUpload}
            id="excel-upload"
            style={{ display: 'none' }}
          />
          <label htmlFor="excel-upload" className="upload-button">
            <Upload size={24} />
            {isLoading ? 'Đang tải...' : 'Chọn file Excel'}
          </label>
          {currentFile && (
            <div className="file-info">
              <FileText size={16} />
              <span>{currentFile.name}</span>
            </div>
          )}
        </div>

        <div className="action-buttons">
          <button onClick={downloadTemplate} className="btn btn-secondary">
            <Download size={16} />
            Tải template mẫu
          </button>
        </div>
      </div>

      {dataStats && (
        <div className="data-stats">
          <h3>Thống kê dữ liệu</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-label">Tổng từ vựng:</span>
              <span className="stat-value">{dataStats.totalWords}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Cập nhật lần cuối:</span>
              <span className="stat-value">{dataStats.lastUpdated}</span>
            </div>
          </div>
        </div>
      )}

      <div className="instructions">
        <h3>Hướng dẫn sử dụng</h3>
        <div className="instruction-list">
          <div className="instruction-item">
            <CheckCircle size={16} />
            <span>File Excel cần có cấu trúc: STT, Dịch nghĩa, Chữ viết, Phiên âm, Note</span>
          </div>
          <div className="instruction-item">
            <CheckCircle size={16} />
            <span>Hàng đầu tiên là header, bắt đầu từ hàng thứ 2</span>
          </div>
          <div className="instruction-item">
            <CheckCircle size={16} />
            <span>Dữ liệu sẽ được tự động phân loại theo chủ đề</span>
          </div>
          <div className="instruction-item">
            <CheckCircle size={16} />
            <span>Có thể cập nhật file Excel hàng ngày và tải lại</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExcelManager; 