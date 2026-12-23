import Image from 'next/image';
import Link from 'next/link';

interface TreatmentOptionsProps {
  branch: string;
  image?: string;
}

const TreatmentOptions = ({ branch, image }: TreatmentOptionsProps) => {
  return (
    <div className='container mx-auto'>
      {image && (
        <div className='mx-auto mt-16 flex max-w-fit items-center justify-center space-x-3 rounded-lg border px-2.5 py-2.5 dark:border-gray-600'>
          <Image
            quality={85}
            src={image}
            alt='IVF Treatment'
            width={100}
            height={100}
            className='w-20 rounded-lg bg-white dark:bg-gray-200/70'
            loading='lazy'
          />
          <div className='font-lexend text-xl font-bold'>Accredited by NABH</div>
        </div>
      )}
      <div className='px-2 py-16 text-center font-heading text-xl font-bold lg:py-20 lg:text-2xl'>
        Infertility Treatment Options at {branch}
      </div>
      <div className='grid grid-cols-2 gap-x-3 gap-y-16 px-2 pb-10 lg:grid-cols-4 lg:gap-16 lg:pb-16'>
        {Data.map((items) => (
          <div
            key={items?.id}
            className='group flex flex-col items-center justify-between rounded-xl border border-gg-400 font-content transition-all duration-300 hover:-translate-y-2 hover:bg-pink-50 hover:shadow-2xl dark:border-2 dark:border-gray-700 dark:hover:bg-gray-700'
          >
            <div className='mx-auto -mt-14 flex h-28 w-28 items-center justify-center rounded-full'>
              <Image
                quality={85}
                src={items?.image}
                alt={items?.treatent}
                width={100}
                height={100}
                className='w-20 transition-all duration-300 group-hover:grayscale-0 dark:grayscale'
                loading='lazy'
              />
            </div>
            <div className='flex flex-col items-center justify-center py-2'>
              <div className='pb-2 text-center font-heading text-xl font-bold'>
                {items?.treatent}
              </div>
              <div className='px-3 text-center text-base'>{items?.desc}</div>
            </div>
            <div className='w-full rounded-b-xl border bg-gg-500 py-1 text-center dark:border-gray-800 dark:bg-gray-500'>
              <Link
                href={items?.link}
                className='font-content font-bold text-white dark:text-white'
              >
                Learn More
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TreatmentOptions;

const Data = [
  {
    id: 1,
    treatent: 'IVF Treatment',
    desc: 'One team plans and explains every stage of your IVF, from your first scan to embryo transfer. Everybody responds differently; your fertility doctor will explain the risks and whether IVF is right for you.',
    link: '/treatments/ivf-treatment-in-bangalore',
    image: 'https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms75xwg6h0v007pngs2mcusa',
  },
  {
    id: 2,
    treatent: 'ICSI',
    desc: 'Your specialist will tell you if your reports call for ICSI, and explain why and what each step involves before you begin.',
    link: '/treatments/icsi-treatment-in-bangalore',
    image: 'https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms75xwgsh0v407pnuirvx6v1',
  },
  {
    id: 3,
    treatent: 'IUI',
    desc: 'A less invasive option that many couples consider first. Your specialist will tell you whether IUI suits your reports.',
    link: '/treatments/iui-treatment-in-bangalore',
    image: 'https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms75xwhhh0v807pn6j9p68jj',
  },
  {
    id: 4,
    treatent: 'TESA/PESA',
    desc: "Sperm retrieval for men with low sperm count or poor sperm quality, when your andrologist advises it. You'll know what the procedure involves before you decide.",
    link: '/treatments/pesa-and-tesa',
    image: 'https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms75y8nfh0x107pnt4cytv4g',
  },
  {
    id: 5,
    treatent: 'Blastocyst Culture',
    desc: 'Embryos grow in the lab for a longer period before transfer. Your doctor and embryologist will explain whether blastocyst culture suits your treatment.',
    link: '/treatments/ivf-treatment-in-bangalore',
    image: 'https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms75y8nsh0x507pn2ena7rc5',
  },
  {
    id: 6,
    treatent: 'Gyanec Treatments',
    desc: 'Treatment for gynaecological conditions that can affect your health and fertility. Your doctor explains each option and what it involves.',
    link: '/resources/causes/polycystic-ovarian-syndrome-pcos',
    image: 'https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms75y8ofh0x907pnpm4xtraw',
  },
  {
    id: 7,
    treatent: 'Natural Conception',
    desc: 'Want to try naturally before treatment? Our natural conception programme helps you understand your fertility and what your reports mean, with your doctor guiding each step.',
    link: '/treatments/natural-pregnancy',
    image: 'https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms75y8p0h0xd07pnzx4wnhdr',
  },
  {
    id: 8,
    treatent: 'Semen Analysis / CASA',
    desc: 'A detailed semen analysis, including computer-assisted semen analysis (CASA), helps you understand your fertility status. Your andrologist talks you through the results.',
    link: '/resources/diagnosis/semen-analysis',
    image: 'https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms75y8plh0xh07pn6z5ixmoe',
  },
];
