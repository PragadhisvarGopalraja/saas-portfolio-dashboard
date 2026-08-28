import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { transactions } from "@/lib/data";

const statusStyles: Record<string, string> = {
  Paid: "bg-success/10 text-success hover:bg-success/10",
  Pending: "bg-amber-500/10 text-amber-600 hover:bg-amber-500/10",
  Failed: "bg-destructive/10 text-destructive hover:bg-destructive/10",
};

export function TransactionsTable() {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader>
        <CardTitle className="text-base font-semibold">
          Recent Transactions
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Latest payments processed across your account
        </p>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Transaction ID</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((txn) => (
              <TableRow key={txn.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary/10 text-xs font-medium text-primary">
                        {txn.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-sm font-medium">{txn.customer}</div>
                      <div className="text-xs text-muted-foreground">
                        {txn.email}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {txn.id}
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {txn.date}
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className={statusStyles[txn.status]}>
                    {txn.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right text-sm font-medium">
                  {txn.amount}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}