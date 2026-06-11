import Svg, { Path, G, ClipPath, Defs, Rect } from 'react-native-svg';

export interface IconProps {
  width?: number;
  height?: number;
  color?: string;
}
const FallbackIcon = (props: IconProps) => {
  const { width = 10, height = 10, color = 'black' } = props;

  return (
    <Svg width={width} height={height} viewBox="0 0 10 10" fill="none">
      <G clipPath="url(#clip0_201_11122)">
        <Path d="M7.92933 1.5249H1.82995C1.32466 1.5249 0.915039 1.93452 0.915039 2.43981V7.31932C0.915039 7.82461 1.32466 8.23423 1.82995 8.23423H7.92933C8.43462 8.23423 8.84424 7.82461 8.84424 7.31932V2.43981C8.84424 1.93452 8.43462 1.5249 7.92933 1.5249Z" stroke={color} strokeWidth="0.609939" strokeLinejoin="round" />
        <Path d="M6.40437 3.96475C6.74123 3.96475 7.01431 3.69167 7.01431 3.35481C7.01431 3.01795 6.74123 2.74487 6.40437 2.74487C6.06751 2.74487 5.79443 3.01795 5.79443 3.35481C5.79443 3.69167 6.06751 3.96475 6.40437 3.96475Z" stroke={color} strokeWidth="0.609939" strokeMiterlimit="10" />
        <Path d="M5.79455 6.40046L4.06652 4.67567C3.95656 4.56573 3.80876 4.50194 3.65334 4.49734C3.49792 4.49273 3.34661 4.54766 3.23033 4.65089L0.915039 6.70943" stroke={color} strokeWidth="0.609939" strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M4.26953 8.23424L6.62046 5.8833C6.72798 5.77557 6.87188 5.71193 7.02392 5.70488C7.17596 5.69783 7.32514 5.74787 7.44217 5.84518L8.84407 7.01436" stroke={color} strokeWidth="0.609939" strokeLinecap="round" strokeLinejoin="round" />
      </G>
      <Defs>
        <ClipPath id="clip0_201_11122">
          <Rect width="9.75902" height="9.75902" fill="white" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default FallbackIcon;