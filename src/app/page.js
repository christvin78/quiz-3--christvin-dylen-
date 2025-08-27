
import { Row, Col } from 'antd';
import React from 'react';

export default function App() {
  return (
    <>
      <script src="https://cdn.tailwindcss.com"></script>
    
      <div className="bg-gradient-to-r from-blue-50 to-indigo-100 min-h-screen p-8 flex flex-col justify-center items-center">
        <h1 className="mb-12 text-center text-4xl md:text-5xl font-extrabold text-indigo-900 drop-shadow-md animate-pulse">
          Ant Design Grid Quiz
        </h1>

        <Row gutter={16} className="w-full max-w-6xl">
          <Col xs={24} md={6}>
            <div className="bg-white p-6 text-center rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 mb-6 md:mb-0 border-t-4 border-blue-500">
              <h2 className="text-xl font-bold text-blue-700">Column 1</h2>
            </div>
          </Col>

          <Col xs={24} md={6}>
            <div className="bg-white p-6 text-center rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 mb-6 md:mb-0 border-t-4 border-green-500">
              <h2 className="text-xl font-bold text-green-700">Column 2</h2>
            </div>
          </Col>

          <Col xs={24} md={6}>
            <div className="bg-white p-6 text-center rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 mb-6 md:mb-0 border-t-4 border-yellow-500">
              <h2 className="text-xl font-bold text-yellow-700">Column 3</h2>
            </div>
          </Col>

          <Col xs={24} md={6}>
            <div className="bg-white p-6 text-center rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 border-t-4 border-red-500">
              <h2 className="text-xl font-bold text-red-700">Column 4</h2>
            </div>
          </Col>
        </Row>
      </div>
    </>
  );
}
