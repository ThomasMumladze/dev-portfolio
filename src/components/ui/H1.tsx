interface Props {
    children: any;
    className: string;
}
const H1 = (props: Props) => {
    const { children, className } = props;
    return <h1 className={className}>{children}</h1>;
};

export default H1;
