"use client";

import PageContentWrapper from "@/components/PageWrapper";
import ProductOrdersTable from "./components/ProductOrdersTable";
import styles from "./productOrders.module.scss";

export default function ProductOrderPage({
  searchValue,
}: {
  searchValue: string;
}) {
  return (
    <>
      <PageContentWrapper>
        <div className={styles.tableWrapper}>
          <ProductOrdersTable search={searchValue} />
        </div>
      </PageContentWrapper>
    </>
  );
}
