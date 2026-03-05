//rfc
import React, { Fragment } from 'react'
import logo from './../assets/logo.png'
import bmi from './../assets/bmi.png'
import bmr from './../assets/bmr.png'
import car from './../assets/car.png'
import { Link } from 'react-router-dom'

export default function Home() {
    return (
        <>
            <div className='flex flex-col w-full items-center mt-30'>
                <img src={logo} alt="logo" className='w-20' />
                <h1 className='text-2xl font-bold mt-5'>
                    เครื่องมือคำนวณออนไลน์
                </h1>
                <h3>เลือกการคำนวณที่คุณต้องการจากรายการด้านล่าง</h3>

                {/* ส่วนของการแสดงปุ่มลิงค์ไปยัง /bmi, /bmr, /car */}
                <div className='flex gap-5 mt-5'>
                    <Link to='bmi' className='w-60 shadow-lg rounded-lg p-5 flex flex-col items-center gab-3 bg-blue-50'>
                        <img src={bmi} alt="bmi" className='w-25' />
                        <h3 className='text-lg font-bold'>BMI (ดัชนีมวลกาย)</h3>
                        <h6 className='text-xs text-center'>คำนวณว่าน้ำหนักของคุณเหมาะสมกับส่วนสูงของคุณหรือไม่</h6>
                    </Link>
                   <Link to='bmr' className='w-60 shadow-lg rounded-lg p-5 flex flex-col items-center gab-3 bg-blue-50'>
                        <img src={bmr} alt="bmr" className='w-25' />
                        <h3 className='text-lg font-bold'>BMR (อัตราการเผาพลาญ)</h3>
                        <h6 className='text-xs text-center'>คำนวณพลังงานขั้นต่ำที่ร่างกายต้องการ</h6>
                    </Link>
                    <Link to='car' className='w-60 shadow-lg rounded-lg p-5 flex flex-col items-center gab-3 bg-blue-50'>
                        <img src={car} alt="car" className='w-25' />
                        <h3 className='text-lg font-bold'>การผ่อนชำระรถยนต์</h3>
                        <h6 className='text-xs text-center'>คำนวณค่างวดรถยนต์</h6>
                    </Link>
                </div>
            </div>
        </>
    )
}
