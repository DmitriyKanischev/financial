import { observer } from 'mobx-react-lite';
import styles from './Budget.module.scss';
import { Table } from 'antd';
import { useStore } from '../../hooks/useStore';

const Budget: React.FC = observer(() => {
  const { expenseStore } = useStore();
  const month = expenseStore.transactions.find(
    (group) => group.id === expenseStore.selectedMonthId,
  );
  const dataSource = (month?.items ?? []).map((item) => {
    const categoryIndex = expenseStore.categories.indexOf(item.category);

    return {
      key: item.id,
      merchant: item.merchant,
      date: item.date,
      categoryIcon: expenseStore.icons[categoryIndex],
      description: item.description,
      amount: item.amount,
    };
  });
  const columns = [
    {
      title: 'Продукт',
      dataIndex: 'merchant',
      key: 'merchant',
    },
    {
      title: 'Дата',
      dataIndex: 'date',
      key: 'date',
    },
    {
      title: 'Категория',
      dataIndex: 'categoryIcon',
      key: 'categoryIcon',
    },
    {
      title: 'Описание',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Сумма',
      dataIndex: 'amount',
      key: 'amount',
    },
  ];

  return (
    <section className={`${styles.Budget_wrapper} common_border`}>
      <Table
        dataSource={dataSource}
        columns={columns}
        rowKey="key"
        pagination={{ placement: ['bottomCenter'], size: 'small', pageSize: 5 }}
      />
    </section>
  );
});

export default Budget;
