type PricePerShareTableProps = {
  fairPrice: number;
};

export const PricePerShareTable = ({ fairPrice }: PricePerShareTableProps) => {
  return (
    <table className='mt-5'>
      <tbody>
        <tr className='bg-green-400'>
          <th>DDM Price Per Share</th>
          <td>
            <strong>{fairPrice}</strong>
          </td>
        </tr>
      </tbody>
    </table>
  );
};
