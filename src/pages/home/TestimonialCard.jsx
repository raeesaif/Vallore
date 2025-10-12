import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import HeadphonesOutlinedIcon from '@mui/icons-material/HeadphonesOutlined';
import CreditCardOutlinedIcon from '@mui/icons-material/CreditCardOutlined';
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined';
import FlashOnOutlinedIcon from '@mui/icons-material/FlashOnOutlined';
const TESTIMONIAL = [
  {
    id: 1,
    icon: <LocalShippingOutlinedIcon />,
    title: "Free Shipping",
    description: "Free shipping on all orders over $100 worldwide",
  },
  {
    id: 2,
    icon: <ShieldOutlinedIcon />,
    title: "Secure Payment",
    description: "100% secure payment with SSL encryption",
  },
  {
    id: 3,
    icon: <HeadphonesOutlinedIcon />,
    title: "24/7 Support",
    description: "Premium customer support available 24/7",
  },
  {
    id: 4,
    icon: <CreditCardOutlinedIcon />,
    title: "Easy Returns",
    description: "30-day hassle-free return policy",
  },
  {
    id: 5,
    icon: <WorkspacePremiumOutlinedIcon />,
    title: "Premium Quality",
    description: "Only the finest materials and craftsmanship",
  },
  {
    id: 6,
    icon: <FlashOnOutlinedIcon />,
    title: "Fast Delivery",
    description: "Express delivery within 2-3 business days",
  },

]

const TestimonialCard = () => {

  return (
    <>
      <div className="text-center">
        <div className='flex justify-center mb-1'>
          <h1 className="text-5xl font-bold text-black mr-2  ">
            Why Choose
          </h1>
          <span className="bg-gradient-to-r from-[#4664c4] to-[#9e4444] bg-clip-text text-transparent text-5xl font-bold">
            E-Commerce
          </span>
        </div>
        <div className='mt-5 text-xl text-gray-400' >
          <p>Experience the difference with our premium service and commitment to excellence</p>
        </div>
      </div>
      <div className='container mx-auto  mt-20 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 gap-6 mb-10"' >
        {TESTIMONIAL?.map((item) => (
          <div key={item.id} className="flex flex-col items-center group  hover:shadow-xl/30 shadow-blue-500 hover:bg-white transition-all duration-300 py-6 px-5 rounded-2xl cursor-pointer" >
            <div className='space-y-3 flex flex-col justify-center items-center :' >
              <h1 className="w-12 h-12 flex items-center justify-center bg-gradient-to-r from-[#4664c4] to-[#9e4444] rounded-full text-white font-semibold cursor-pointer     ">
                {item.icon}
              </h1>

              <h1 className='text-black text-xl font-medium' > {item.title}</h1>
              <p className='text-gray-500 ' >{item.description}</p>
            </div>
          </div>
        ))}
      </div>


    </>
  )
}

export default TestimonialCard