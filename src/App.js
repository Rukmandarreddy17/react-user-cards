import React, { useState, useEffect } from 'react';
import { Card, Button, Row, Col, Modal, Form, Input, Space, Avatar, Spin, Tooltip } from 'antd';
import { EditOutlined, DeleteOutlined, GlobalOutlined, MailOutlined, PhoneOutlined, UserOutlined, HomeOutlined, HeartOutlined, HeartFilled } from '@ant-design/icons';

const App = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [form] = Form.useForm();
  const [likedUsers, setLikedUsers] = useState({});

  useEffect(() => {
    // Inject Ant Design CSS from a CDN to fix the import error.
    const link = document.createElement('link');
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/antd/4.24.16/antd.min.css';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();
        setUsers(data);
      } catch (error) {
        console.error("Failed to fetch users:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleEdit = (user) => {
    setEditingUser(user);
    form.setFieldsValue({
      name: user.name,
      email: user.email,
      phone: user.phone,
      website: user.website,
    });
    setIsModalVisible(true);
  };

  const handleDelete = (id) => {
    const newUsers = users.filter(user => user.id !== id);
    setUsers(newUsers);
  };

  const handleLike = (id) => {
    setLikedUsers(prevLikedUsers => ({
      ...prevLikedUsers,
      [id]: !prevLikedUsers[id],
    }));
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setEditingUser(null);
  };

  const handleOk = (values) => {
    const updatedUsers = users.map(user =>
      user.id === editingUser.id ? { ...user, ...values } : user
    );
    setUsers(updatedUsers);
    setIsModalVisible(false);
    setEditingUser(null);
  };

  const onFinish = (values) => {
    handleOk(values);
  };

  return (
    <div className="bg-gray-100 min-h-screen p-8 antialiased">
      <style>{`
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji';
        }
        .container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .loading-container {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 80vh;
        }
        .user-card {
          border-radius: 8px;
          transition: all 0.3s ease;
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
          overflow: hidden;
        }
        .user-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
        }
        .avatar-container {
          display: flex;
          justify-content: center;
          padding-top: 1rem;
        }
        .card-footer {
          display: flex;
          justify-content: center;
          border-top: 1px solid #f0f0f0;
          padding: 10px 0;
        }
        .ant-card-meta-detail {
          padding-top: 1rem;
          text-align: center;
        }
        .ant-card-meta-title {
          white-space: normal;
          font-size: 1.25rem;
          font-weight: 600;
        }
        .ant-card-meta-description {
          text-align: left;
        }
      `}</style>
      <div className="container">
        {loading ? (
          <div className="loading-container">
            <Spin size="large" />
          </div>
        ) : (
          <Row gutter={[24, 24]} className="justify-center">
            {users.map((user) => (
              <Col xs={24} sm={12} md={8} lg={6} key={user.id}>
                <Card
                  className="user-card"
                  cover={
                    <div className="flex flex-col items-center p-8 bg-gray-200">
                      <Avatar
                        size={{ xs: 120, sm: 120, md: 120, lg: 120, xl: 120, xxl: 120 }}
                        src={`https://avatars.dicebear.com/v2/avataaars/${user.username}.svg?options[mood][]=happy`}
                        alt={user.name}
                      />
                      <div className="mt-4 text-center">
                        <p className="text-red-500 font-bold text-sm">You are using an outdated API endpoint.</p>
                        <a href="#" className="text-sm text-gray-500 hover:underline">Documentation</a>
                      </div>
                    </div>
                  }
                  actions={[
                    <Button
                      type="text"
                      icon={likedUsers[user.id] ? <HeartFilled style={{ color: 'red' }} /> : <HeartOutlined />}
                      onClick={() => handleLike(user.id)}
                    />,
                    <Tooltip title="Edit"><Button type="text" icon={<EditOutlined />} onClick={() => handleEdit(user)} /></Tooltip>,
                    <Tooltip title="Delete"><Button type="text" danger icon={<DeleteOutlined />} onClick={() => handleDelete(user.id)} /></Tooltip>,
                  ]}
                >
                  <Card.Meta
                    title={user.name}
                    description={
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <MailOutlined className="text-gray-500" />
                          <a href={`mailto:${user.email}`} className="text-gray-700 hover:text-blue-500">{user.email}</a>
                        </div>
                        <div className="flex items-center space-x-2">
                          <PhoneOutlined className="text-gray-500" />
                          <span className="text-gray-700">{user.phone}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <GlobalOutlined className="text-gray-500" />
                          <a href={`http://${user.website}`} target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-blue-500">{user.website}</a>
                        </div>
                      </div>
                    }
                  />
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </div>

      <Modal
        title="Edit User"
        visible={isModalVisible}
        onCancel={handleCancel}
        footer={null}
      >
        <Form
          form={form}
          onFinish={onFinish}
          layout="vertical"
        >
          <Form.Item
            name="name"
            label="Name"
            rules={[{ required: true, message: 'Please enter a name!' }]}
          >
            <Input prefix={<UserOutlined />} placeholder="Name" />
          </Form.Item>
          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true, message: 'Please enter an email!', type: 'email' }]}
          >
            <Input prefix={<MailOutlined />} placeholder="Email" />
          </Form.Item>
          <Form.Item
            name="phone"
            label="Phone"
            rules={[{ required: true, message: 'Please enter a phone number!' }]}
          >
            <Input prefix={<PhoneOutlined />} placeholder="Phone" />
          </Form.Item>
          <Form.Item
            name="website"
            label="Website"
            rules={[{ required: true, message: 'Please enter a website!' }]}
          >
            <Input prefix={<GlobalOutlined />} placeholder="Website" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" className="w-full">
              Save
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default App;
