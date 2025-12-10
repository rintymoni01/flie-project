

import './App.css'

function App() {


  return (
<div style={{ width: "210mm", minHeight: "250mm" }}className="px-10 container mx-auto  py-8 invoice-container border bg-white text-black">
 
<div className=' flex justify-between items-center'>
    <div>
  <img src="/image/headerimg.png" alt="" />

 <div className='text-xs pt-6'>
    <p > Customer Name: Mahedi Hossain</p>
<p className='py-1'>Company: RFL GROUP</p>
<p>Address: 123 Lingkod St., Dhaka 1219</p>
<p className='pt-1'>Contact No.: 01844-661712</p>
  
 </div>
</div>
<div className='text-xs'>
  <p>Date: 01/25/2030</p>
<p className='py-1'>Valid Until: 02/25/2030</p>
<p>Customer ID: 123456</p>
<p className='py-1  text-[#64A53D] font-bold'>INVOICE #1234</p>

<p className='pt-8 pb-1 font-bold'>SALESMAN</p>
<p className='text-[#64A53D]'>AKIBUL ISLAM</p>
</div>
</div>
<div className='text-center text-xl font-bold  text-[#64A53D]'>
  <h2 className='pb-1'>Product Details</h2>
  <hr  className='pb-2'/>
</div>
<div className="flex gap-4 items-start pt-1 pb-3 ">


  <div className="border-2 h-25 w-26 mt-2 border-[#64A53D]">
    <img className="h-19 w-20 pl-1 object-cover" src="/image/first.png" alt="" />
    <hr className="text-[#64A53D]" />
    <div className="text-center text-xs text-[#64A53D]">
      S4-65"
    </div>
  </div>


  <div className="w-full ">

    <div className="flex justify-between items-center w-full">
      <p className="text-xl font-bold ">Amdox Interactive Flat Panel x1</p>
      <p className="text-xl">৳ 320000</p>
    </div>

    
    <div className="flex py-1  font-semibold text-xs flex-wrap">
      <p><span className="text-[#64A53D]">Model:</span> S4</p>
      <p><span className="text-[#64A53D]">Size:</span> 65"</p>
      <p><span className="text-[#64A53D]">Brand:</span> Amdox</p>
      <p><span className="text-[#64A53D]">Warranty:</span> 5 Years</p>
      <p><span className="text-[#64A53D]">Panel Life Time:</span> 50,000 Hours</p>
    </div>

    <div className="font-semibold text-xs ">
      <p className=''>
        <span className='text-[#64A53D]'>Include: </span> 1 Set × Wall Mount + Clamps & Screw, Remote Controller, 
        Power Cable, Pointer, Touch Pen
      </p>

      <div className="w-38 text-center py-1 rounded-full bg-[#ebf8e5] mt-1">
        <p>SN: D2503002903110088</p>
      </div>
    </div>

  </div>
</div>

<hr className='text-gray-100'/>



<div className="flex gap-4 items-start pt-1 pb-3">


  <div className="border-2 h-25 w-26 mt-2 border-[#64A53D]">
    <img className="h-19 w-20 pl-1 object-cover" src="/image/scend.png" alt="" />
    <hr className="text-[#64A53D]" />
    <div className="text-center text-xs text-[#64A53D]">
      S4-65"
    </div>
  </div>


  <div className="w-full">

    <div className="flex justify-between items-center w-full">
      <p className="text-xl font-bold">Amdox OPS xi</p>
      <p className="text-xl">৳ 80000</p>
    </div>

    
    <div className="flex gap-4 py-1 font-semibold text-xs flex-wrap">
      <p><span className="text-[#64A53D]">Model:</span> Core 15 Gen 2</p> 
      <p><span className="text-[#64A53D]">Brand:</span>Amdox</p> 
    </div>

    <div className="font-semibold text-xs mt-1">
      <p className='pb-2 text-[#64A53D]'>
        Include:
      </p>

      <div className="w-38 text-center py-1 rounded-full bg-[#ebf8e5] mt-1">
        <p>SN: D2503002903110088</p>
      </div>
    </div>

  </div>
</div>
<hr className='text-gray-100'/>

<div className="flex gap-4 items-start pt-1 pb-6">


  <div className="border-2 h-25 w-26 mt-2 border-[#64A53D]">
    <img className="h-19 w-20 pl-1 object-cover" src="/image/third.png" alt="" />
    <hr className="text-[#64A53D]" />
    <div className="text-center text-xs text-[#64A53D]">
      S4-65"
    </div>
  </div>


  <div className="w-full">

    <div className="flex justify-between items-center w-full">
      <p className="text-xl font-bold">Touch Pen x1</p>
      <p className="text-xl">৳ 5000</p>
    </div>

    
    <div className="flex gap-4 py-1 font-semibold text-xs flex-wrap">
      <p><span className="text-[#64A53D]">Model:</span> TRP21</p> 
      <p><span className="text-[#64A53D]">Brand:</span>Amdox</p> 
    </div>

    <div className="font-semibold text-xs mt-1">
      <p className='pb-1 text-[#64A53D]'>
        Include:
      </p>

      <div className="w-38 text-center py-1 rounded-full bg-[#ebf8e5] ">
        <p>SN: D2503002903110088</p>
      </div>
    </div>

  </div>
</div>
<div className='flex gap-4'>
<div>
  <div className='pb-2'>
      <div className='text-sm bg-[#dcf7d0] font-semibold  w-90 py-2 rounded-md pl-4'>
 <p className='text-[#64A53D] text-md font-bold'> Service Warranty: <span className='text-black font-bold text-md'>Amdox Interactive Flat Panel</span></p>
<p>1 Year Replacement,</p>
<p>2 Year parts,</p>
<p>2 Year Service</p>
</div>
  </div>
<div className='text-sm bg-[#dcf7d0] font-semibold  w-90 py-2 rounded-md pl-4'>
 <p className='text-[#64A53D] text-md font-bold'> Delivery + Installation:</p>
<p>Installation Charge all over Dhaka is free but outside <br /> of 
Dhaka Charge will be 50% with logistics</p>

</div>
</div>
<p className='h-47 w-0.5 bg-[#64A53D] '></p>
<div>
  <div className='flex gap-3 border-b h-36 pt-1 border-[#64A53D]'>
 <div className='text-sm font-semibold'>
   <p className='pb-3'>Sub Total  </p>
  <p className='py-2'>Installation Charge</p>
  <p>Discount </p>
  <p className='py-2'>Advance Paid </p>

 </div>


 <div className='text-sm font-semibold'>
  <p>৳ 405000</p>
  <p className="text-[7px] text-gray-400 py-1 ">(Excluding VAT & TAX)</p>
  <p className='pb-2'>৳ 0</p>
  <p>৳ 0</p>
  <p className='pb-2 '>৳ 5000</p>
 </div>

</div>
<div className='flex justify-between text-xl pt-1 font-bold text-[#64A53D]'>
  <p>Due </p>
  <p>400000</p>
</div>
</div>
 
</div>
<div className='pt-3'>
  <p><span className='text-md font-bold text-[#64A53D]'>In Words:</span> Four Lac Taka only</p>
  <div className='flex gap-80 pt-2 text-md font-bold text-[#64A53D]' >
<p>For Client</p>
<p>For Amdox</p>
  </div>
  
  <div className='flex gap-73 text-xs pt-4 text-gray-500'>
     <p className='border-t border-[#64A53D]'>Recieved Signature</p>
  <p className='border-t border-[#64A53D]'>Authorized Seal & Signature</p>
  </div>
</div>

</div>
  )
}

export default App
