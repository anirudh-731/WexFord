"use client"
import React, { useEffect, useState } from 'react'
import Script from 'next/script'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { fetchuser, fetchpayments, initiate } from '../actions/useractions'
import { useSearchParams } from 'next/navigation'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Bounce } from 'react-toastify';
import { notFound } from "next/navigation"


const PaymentPage = ({ username }) => {
    const { data: session } = useSession()
    const [paymentform, setpaymentform] = useState({})
    const [currentUser, setcurrentUser] = useState({})
    const [payments, setPayments] = useState([])
    const router = useRouter()
    const searchParams = useSearchParams()

    const getData = async (params) => {
        let u = await fetchuser(username)
        setcurrentUser(u)
        let dbpayments = await fetchpayments(username)
        setPayments(dbpayments)
    }

    useEffect(() => {
        getData()
    }, [])

    useEffect(() => {
        if (searchParams.get("paymentdone") == "true") {
            toast('Thanks for your donation!', {
                position: "top-right",
                autoClose: 3500,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                transition: Bounce,
            });
        }
        router.push(`/${username}`)

    }, [])


    const handleChange = (e) => {
        setpaymentform({ ...paymentform, [e.target.name]: e.target.value })
    }

    const pay = async (amount) => { 
        //get the order id  
        let a = await initiate(amount, username, paymentform)
        let orderId = a.id
        var options = {
            "key": currentUser.razorpayid, // Enter the Key ID generated from the Dashboard
            "amount": amount, // Amount is in currency subunits. Default currency is INR. Hence, 50000 refers to 50000 paise
            "currency": "INR",
            "name": "WexFord", //your business name
            "description": "Test Transaction",
            "image": "https://example.com/your_logo",
            "order_id": orderId, //This is a sample Order ID. Pass the `id` obtained in the response of Step 1
            "callback_url": `${process.env.NEXT_PUBLIC_URL}/api/razorpay`,
            "prefill": { //We recommend using the prefill parameter to auto-fill customer's contact information especially their phone number
                "name": session?.user?.name || "Guest",
                "email": session?.user?.email || "guest@example.com",
            },
            "notes": {
                "address": "Razorpay Corporate Office"
            },
            "theme": {
                "color": "#3399cc"
            }
        }

        var rzp1 = new Razorpay(options);
        rzp1.open();
    }


    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light" />
            {/* Same as */}


            <Script src="https://checkout.razorpay.com/v1/checkout.js"></Script>

            <div className='cover w-full realtive'>
                <img className='object-cover w-full h-44 md:h-[290px]' src={currentUser.coverpic} alt="coverpic" elementtiming="Creator Public Page : Base Page" data-is-key-element="true"></img>
                {/* Wrapper container (relative for positioning if needed) */}
                <div className="relative flex justify-center mt-10 md:mt-20">
                    <div className="absolute -top-[93px] md:-top-36 border-4 border-white rounded-full ">
                        <img
                            className="rounded-full w-24 h-24 md:w-32 md:h-32 object-cover"
                            src={currentUser.profilepic}
                            alt="Pfp"
                        />
                    </div>
                </div>

            </div>
            <div className='info flex justify-center items-center my-[18px] flex-col gap-[6px]'>
                <div className='font-bold text-lg'>
                    @{username}
                </div>
                <div className='text-slate-400'>
                    Let's help {currentUser.name} get a coffee!
                </div>
                <div className='text-slate-400'>
                    {payments.length} Payments . ₹{payments.reduce((a, b) => a + b.amount, 0)} raised
                </div>

                <div className='payment flex gap-3 w-[92%] mt-10 flex-col md:flex-row mb-12'>
                    <div className='supporters w-full md:w-1/2 bg-slate-900 rounded-lg p-8'>
                        <h2 className='text-2xl font-bold my-5'>Top 10 Supporters</h2>
                        <ul className='mx-5 text-lg'>
                            {payments.length == 0 && <li>No Payments yet</li>}
                            {payments.slice(0, 10).map((p, i) => {
                                return <li key={i} className='my-4 flex gap-2 itmes-center'>
                                    <img width={33} src='avatar.gif' alt='user avatar' />
                                    <span>{p.name} donated <span className='font-bold'>₹{p.amount}</span> with a message "{p.message}" </span></li>
                            })}
                        </ul>
                    </div>
                    
                    {session ? (
                    <div className='makePayment w-full md:w-1/2 bg-slate-900 rounded-lg p-8'>
                        <h2 className='text-2xl font-bold my-5'>Make a payment</h2>
                        <div className='flex gap-2 flex-col'>

                            <input onChange={handleChange} value={paymentform.name} name='name' type='text' className='w-full rounded-lg bg-slate-800 p-3' placeholder='Enter Name' />


                            <input onChange={handleChange} value={paymentform.message} name='message' type='text' className='w-full rounded-lg bg-slate-800 p-3' placeholder='Enter Message' />

                            <input onChange={handleChange} value={paymentform.amount} name='amount' type='text' className='w-full p-3 rounded-lg bg-slate-800' placeholder='Enter Amount' />

                            <div className='text-center mt-2'>

                                <button onClick={() => pay(Number.parseInt(paymentform.amount) * 100)} className="relative w-full inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 disabled:bg-slate-600 disabled:from-purple-100" disabled={paymentform.name?.length < 3 || paymentform.message?.length < 2 || paymentform.amount?.length < 1}>
                                    <span className="relative px-5 py-2.5 transition-all ease-in duration-75 text-white rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
                                        Pay
                                    </span>
                                </button>
                            </div>

                        </div>

                        <div className='flex items-center md:items-start md:flex-row gap-[14px] mt-[14px]'>
                            <button className='bg-slate-800 p-3 rounded-lg' onClick={() => pay(1000)}>Pay ₹10</button>
                            <button className='bg-slate-800 p-3 rounded-lg' onClick={() => pay(2000)}>Pay ₹20</button>
                            <button className='bg-slate-800 p-3 rounded-lg' onClick={() => pay(3000)}>Pay ₹30</button>
                        </div>

                    </div>
                    ) : (
                    <div className='w-full md:w-1/2 flex justify-center items-center bg-slate-900 rounded-lg p-8 text-lg text-slate-300'>
                    Please log in to make a payment.
                    </div>
                      )}
                </div>


            </div>
        </>
    )
}


export default PaymentPage
