import React, { useState } from 'react';
import Layout from '../components/Layout';

const DanhSachAff = () => {
  const [searchForm, setSearchForm] = useState({
    name: '',
    email: '',
    phone: '',
    agency: ''
  });

  const handleSearch = () => {
    // Add search logic here
    console.log('Searching with:', searchForm);
  };

  const affiliates = [
    {
      id: 1,
      name: 'Annabelle Doney',
      email: 'annabelledoney@gmail.com',
      phone: '0983304106',
      agency: 'Cửa hàng Văn Trung Tín',
      date: '10:20 30/10/2017',
      image: '/images/kt.jpg'
    },
    {
      id: 2,
      name: 'Google Adword',
      email: 'annabelledoney@gmail.com',
      phone: '0983304106',
      agency: 'Cửa hàng Tín Trung Nghĩa',
      date: '10:20 30/10/2017',
      image: '/images/brands/adwords.png'
    }
  ];

  return (
    <Layout>
      <div className="page-header">
        <div className="page-header-content">
          <div className="page-title">
            <h4>
              <i className="icon-arrow-left52 position-left"></i>
              <span className="text-semibold">Danh sách Affiliate</span>
            </h4>
          </div>
        </div>
        <div className="breadcrumb-line breadcrumb-line-component">
          <ul className="breadcrumb">
            <li>
              <a href="/">
                <i className="icon-home2 position-left"></i> Home
              </a>
            </li>
            <li>
              <a href="#">Hệ thống phân phối</a>
            </li>
            <li className="active">Danh sách Affiliate</li>
          </ul>
        </div>
      </div>

      <div className="content">
        <div className="panel panel-flat">
          <div className="panel-body">
            <div className="row">
              <div className="col-xs-3 col-sm-3 col-md-3 col-lg-3">
                <div className="form-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Tên"
                    value={searchForm.name}
                    onChange={(e) => setSearchForm({ ...searchForm, name: e.target.value })}
                  />
                </div>
              </div>
              <div className="col-xs-3 col-sm-3 col-md-3 col-lg-3">
                <div className="form-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Email"
                    value={searchForm.email}
                    onChange={(e) => setSearchForm({ ...searchForm, email: e.target.value })}
                  />
                </div>
              </div>
              <div className="col-xs-3 col-sm-3 col-md-3 col-lg-3">
                <div className="form-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Số điện thoại"
                    value={searchForm.phone}
                    onChange={(e) => setSearchForm({ ...searchForm, phone: e.target.value })}
                  />
                </div>
              </div>
              <div className="col-xs-3 col-sm-3 col-md-3 col-lg-3">
                <div className="form-group">
                  <select
                    className="form-control"
                    value={searchForm.agency}
                    onChange={(e) => setSearchForm({ ...searchForm, agency: e.target.value })}
                  >
                    <option value="">Đại lý giới thiệu</option>
                    <option value="hanoi">Hà Nội</option>
                    <option value="hcm">HCM</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="form-group">
              <div className="text-right">
                <button onClick={handleSearch} className="btn btn-primary">
                  <span className="icon-zoomin3"></span> Tìm kiếm
                </button>
              </div>
            </div>
            <div className="form-group">
              <div className="table-responsive">
                <table className="table table-striped table-bordered table-hover">
                  <thead>
                    <tr>
                      <th className="fontBold">Tên</th>
                      <th className="fontBold">Email</th>
                      <th className="fontBold">Số điện thoại</th>
                      <th className="fontBold">Đại lý giới thiệu</th>
                      <th className="fontBold">Ngày tạo</th>
                      <th className="fontBold text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {affiliates.map((affiliate) => (
                      <tr key={affiliate.id}>
                        <td>
                          <img
                            src={affiliate.image}
                            className="img-circle img-xs position-left"
                            alt=""
                          />
                          <a href="#" className="text-default text-semibold">
                            {affiliate.name}
                          </a>
                        </td>
                        <td>{affiliate.email}</td>
                        <td>{affiliate.phone}</td>
                        <td>{affiliate.agency}</td>
                        <td>{affiliate.date}</td>
                        <td className="text-center">
                          <span className="label label-info">kết quả kinh doanh</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default DanhSachAff;
