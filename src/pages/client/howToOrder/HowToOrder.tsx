import { useNavigate } from 'react-router-dom';
import { Button } from '../../../components/button';
import { Text } from '../../../components/text';
import { Image } from '../../../components/image';

const steps = [
  {
    title: 'Browse Products',
    description:
      'Explore our catalog and find the items you love. When you find the product click button "Buy Now" .',
    img: '/img/add-cart-1.png',
  },
  {
    title: 'Select the option and variant you want',
    description:
      'When you find the product and click Buy NOw you will se the product you selected . Then you can select the option and the variant that you want.',
    img: '/img/add-cart-2.png',
  },
  {
    title: 'Add to Cart',
    description:
      'After you selected the option and the variant you wanted , click "Add To Cart" button.You should see the amount that is located below the add to cart button . If the amount is 0 and you click add to cart , you will se an error "Out Of Stock".',
    img: '/img/add-cart-3.png',
  },
  {
    title: 'Confirm Order',
    description:
      'Review your order and click “Checkout” to navigate to payment page.',
    img: '/img/add-cart-3.png',
  },
  {
    title: 'Complete Payment Form',
    description:
      'Fill in your address and payment details securely.If it has an error it will navigate you to cart page .',
  },
  {
    title: 'Receive Your Package',
    description: 'Sit back and relax! Your order will arrive soon.',
  },
];

export const HowToOrder = () => {
  const navigate = useNavigate();
  return (
    <div className='flex flex-col my-14 gap-8 container'>
      <div className='flex flex-col items-center justify-center gap-3'>
        <Text text={'How to Place an Order'} size='text-3xl' font='font-bold' />
        <Text
          text={
            ' Follow these simple steps to complete your purchase quickly and easily.'
          }
        />
      </div>
      <div className='flex flex-col gap-10'>
        {steps.map((step, index) => (
          <div key={index} className='flex items-start space-x-4'>
            <div className='flex-shrink-0'>
              <div className='w-12 h-12 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full font-bold text-lg'>
                {index + 1}
              </div>
            </div>
            <div className='flex flex-col gap-2'>
              <div className='flex flex-col items-start gap-3'>
                <Text text={step.title} size='text-xl' font='font-semibold' />
                <Text text={step.description} />
              </div>
              {step.img && (
                <Image img={step.img} className={'md:w-1/3 w-3/4'} />
              )}
            </div>
          </div>
        ))}
      </div>

      <div className='flex justify-center'>
        <Button name={'start shopping now'} onClick={() => navigate('/')} />
      </div>
    </div>
  );
};
