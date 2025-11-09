import React from 'react';
import Layout from '../components/Layout';

const DanhSachDaiLy = () => {
  return (
    <Layout>
      <div className="page-header">
        <div className="page-header-content">
          <div className="page-title">
            <h4>
              <i className="icon-arrow-left52 position-left"></i>
              <span className="text-semibold">Danh sách Đại lý</span>
            </h4>
          </div>
        </div>
      </div>
      <div className="content">
        <div className="panel panel-flat">
          <div className="panel-body">
            <p>Danh sách đại lý sẽ được hiển thị ở đây</p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default DanhSachDaiLy;
