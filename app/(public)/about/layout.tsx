import type { Metadata } from "next";


export const metadata: Metadata = {
    title: "AboutLayout metadata",
};

type Props = {
    children: React.ReactNode;
}

const AboutLayout = ({children}:Props) => {
    return (
        <div>
            <hr/>
            about layout:
            {children}
            <hr/>
        </div>
    );
};
export default AboutLayout;
