//rfc
import React from 'react'
import car from './../assets/car.png'
import { Link } from 'react-router-dom'

export default function Car() {
    return (
        <>
            <div className='w-3/5 mx-auto mt-20 flex flex-col items-center
                        shadow-lg rounded-lg p-10 bg-white'>
                {/* แสดงส่วนหัว */}
                <h1 className='text-2xl font-bold'>Car Installment Calculator</h1>
                <h3 className='text-gray-500 mb-5'>คำนวณ Car Installment</h3>
                <img src={car} alt="car" className='w-20 mt-5' />

                {/* แสดงส่วนของการป้อน และการเลือก */}
                <div className='w-full mt-5'>
                    <h3>ชื่อผู้คำนวณ</h3>
                    <input type="number"
                        className='w-full border border-gray-400 rounded p-2 mb-3' />
                    <h3>ราคารถ (บาท)</h3>
                    <input type="number"
                        className='w-full border border-gray-400 rounded p-2 mb-3' />
                    <h3>ดอกเบี้ยต่อปี (%)</h3>
                    <input type="number"
                        className='w-full border border-gray-400 rounded p-2 mb-3' />
                    <h3>เงินดาวน์ (%)</h3>
                    <div className='flex gap-4 mb-3'>
                        <label><input type="radio" name="down" /> 15%</label>
                        <label><input type="radio" name="down" /> 20%</label>
                        <label><input type="radio" name="down" /> 25%</label>
                        <label><input type="radio" name="down" /> 30%</label>
                        <label><input type="radio" name="down" /> 35%</label>
                    </div>
                    <h3>จำนวนเดือนที่ผ่อน</h3>
                    <select className='w-full border rounded p-2'>
                        <option>24 เดือน</option>
                        <option>36 เดือน</option>
                        <option>48 เดือน</option>
                        <option>60 เดือน</option>
                        <option>72 เดือน</option>
                        <option>84 เดือน</option>
                    </select>
                </div>

                {/* แสดงส่วนของปุ่มการทำงาน */}
                <div className='w-full flex mt-5 gap-3'>
                    <button className='w-full bg-blue-600 p-3 rounded cursor-pointer
                    hover:bg-blue-800 text-white font-bold'>
                        <h3>คำนวณ</h3>
                    </button>
                    <button className='w-full bg-gray-400 p-3 rounded cursor-pointer
                    hover:bg-gray-600 text-white font-bold'>
                        <h3>ล้างข้อมูล</h3>
                    </button>
                </div>


                {/* แสดงส่่วนของการแสดงผลการคำนวณ */}
                <div className='mt-5 text-center font-bold'>
                    ผ่อนชำระต่อเดือน: 0.00 บาท
                </div>

                {/* แสดงลิงค์เพื่อกลับไปหน้าหลัก */}
                <Link to="/" className='w-full bg-gray-300 mt-3 p-3 rounded cursor-pointer
                    hover:bg-gray-500 text-black font-bold text-center'>
                    <h3>กลับหน้าหลัก</h3>
                </Link>
            </div>
        </>
    )
}
