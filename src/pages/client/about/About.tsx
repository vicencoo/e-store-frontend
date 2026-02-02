import AdjustIcon from '@mui/icons-material/Adjust';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';
import { Text } from '../../../components/text';

const currentYear = new Date().getFullYear();
const yearsInBusiness = currentYear - 2020;
const BUSINESS_INFO = [
  { id: 1, deatail: '50K+', info: 'Happy Customers' },
  { id: 2, deatail: `${yearsInBusiness} Years`, info: 'In Business' },
  { id: 3, deatail: '10K+', info: 'Products Sold' },
  { id: 4, deatail: '4.9/5', info: 'Customer Rating' },
];

const WHAT_DRIVES_US = [
  {
    id: 1,
    icon: <AdjustIcon />,
    name: 'Our Mission',
    desc: `To deliver exceptional products that enhance everyday life while maintaining the highest standards of quality and sustainability.`,
  },
  {
    id: 2,
    icon: <FavoriteBorderIcon />,
    name: 'Customer First',
    desc: `Every decision we make starts with our customers. Your satisfaction and trust are the foundation of our success.`,
  },
  {
    id: 3,
    icon: <WorkspacePremiumIcon />,
    name: 'Quality Promise',
    desc: `We carefully curate every product, ensuring it meets our rigorous standards before it reaches your hands.`,
  },
  {
    id: 4,
    icon: <PeopleOutlineIcon />,
    name: 'Community Driven',
    desc: `We're more than a store - we're a community of passionate individuals who believe in better living.`,
  },
];

export const About = () => {
  return (
    <div className='flex flex-col min-h-screen container mt-10 mb-20 gap-16'>
      <div className='flex flex-col gap-4 items-center justify-center'>
        <Text
          text={'Crafting Excellence, Delivering Joy'}
          size='text-4xl'
          font='font-semibold'
        />
        <Text
          text={`We started with a simple idea: people deserve products that are both beautiful and functional. Since 2020, we've been on a mission to bring you carefully selected items that make life better.`}
          size='text-lg'
          font='font-medium'
          className='text-dark-gray'
        />
      </div>
      <div className='grid grid-cols-2 gap-5 container'>
        {BUSINESS_INFO.map((item) => (
          <div
            className='flex flex-col items-center justify-center gap-3 w-full bg-white rounded-lg shadow-sm hover:shadow-md py-10 px-4 transition-all duration-300'
            key={item.id}
          >
            <Text
              text={item.deatail}
              size='text-3xl'
              font='font-medium'
              className='text-indigo-500'
            />
            <Text text={item.info} size='text-xl' className='text-middle' />
          </div>
        ))}
      </div>
      <div className='flex flex-col gap-6 bg-white rounded-lg py-10 px-16'>
        <Text text={'Our Story'} size='text-2xl' font='font-semibold' />
        <Text
          text={`It all began in a small studio apartment, where our founder spent countless hours searching for quality products that didn't compromise on style or ethics. Frustrated by the lack of options, the idea was born: create a place where quality meets accessibility.`}
          size='text-sm'
          font='font-medium'
          className='text-middle'
        />
        <Text
          text={`What started as a passion project quickly grew into something bigger. Today, we work with artisans and manufacturers around the world who share our commitment to excellence. Every product in our catalog is personally tested and approved by our team.`}
          size='text-sm'
          font='font-medium'
          className='text-middle'
        />
        <Text
          text={`We believe shopping should be an experience, not just a transaction. That's why we focus on building lasting relationships with our customers, providing exceptional service, and constantly evolving based on your feedback.`}
          size='text-sm'
          font='font-medium'
          className='text-middle'
        />
      </div>
      <span className='flex justify-center'>
        <Text text={'What Drives Us'} size='text-3xl' font='font-medium' />
      </span>

      <div className='flex flex-col gap-7'>
        {WHAT_DRIVES_US.map((item) => {
          return (
            <div
              className='flex flex-col gap-3 w-full bg-white rounded-lg shadow-md px-5 py-3'
              key={item.id}
            >
              <span className='text-indigo-500'>{item.icon}</span>
              <Text text={item.name} size='text-xl' font='font-medium' />
              <Text
                text={item.desc}
                font='font-medium'
                className='text-middle'
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
