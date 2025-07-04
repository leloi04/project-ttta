// src/components/AnnouncementModal.tsx

import React from 'react';
import { Modal, Button, Typography, Image } from 'antd';
import { CloseCircleOutlined } from '@ant-design/icons';
import 'styles/announcement-modal.scss'; // Tạo file SCSS riêng cho modal

const { Title, Paragraph } = Typography;

interface AnnouncementModalProps {
  isVisible: boolean;
  onClose: (v: boolean) => void;
  title: string;
  content: string | React.ReactNode;
  imageUrl?: string; // URL của hình ảnh
  buttonText?: string;
}

const AnnouncementModal: React.FC<AnnouncementModalProps> = ({
  isVisible,
  onClose,
  title,
  content,
  imageUrl,
  buttonText = 'Đóng',
}) => {
  return (
    <Modal
      open={isVisible}
      onCancel={() => onClose(false)}
      footer={null}
      closeIcon={<CloseCircleOutlined style={{ fontSize: '24px', color: '#888' }} />}
      centered
      width={500}
      className="announcement-modal"
    >
      <div className="announcement-modal-content">
        {imageUrl && (
          <div className="modal-image-container">
            <Image
              src={imageUrl}
              alt="Announcement Image"
              preview={false}
              style={{ borderRadius: '8px' }}
            />
          </div>
        )}

        <Title level={3} className="modal-title">
          {title}
        </Title>
        <Paragraph className="modal-description">{content}</Paragraph>

        <Button type="primary" onClick={() => onClose(false)} className="modal-close-button">
          {buttonText}
        </Button>
      </div>
    </Modal>
  );
};

export default AnnouncementModal;
