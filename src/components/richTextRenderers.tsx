import RichTextImage from 'components/RichTextImage';

export const baseRichTextRenderers = {
  img: (props) => <RichTextImage {...props} />,
  p: ({ children }) => <p className='text-justify'>{children}</p>,
  a: ({ children, href }) => (
    <a href={href} className='text-gg-500 underline'>
      {children}
    </a>
  ),
};

export default baseRichTextRenderers;
