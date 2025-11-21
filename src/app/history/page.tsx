'use client';

import Link from 'next/link';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Eye } from 'lucide-react';

const MOCK_HISTORY = [
    { id: 'job_123', url: 'https://example.com/products', status: 'completed', date: '2023-10-27', items: 150 },
    { id: 'job_124', url: 'https://news.site/articles', status: 'failed', date: '2023-10-26', items: 0 },
    { id: 'job_125', url: 'https://store.shop/catalog', status: 'processing', date: '2023-10-28', items: 45 },
];

export default function HistoryPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">Scraping History</h1>
                <p className="text-muted-foreground">
                    View and manage your past scraping jobs.
                </p>
            </div>

            <div className="border rounded-md">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Job ID</TableHead>
                            <TableHead>Target URL</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Items</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {MOCK_HISTORY.map((job) => (
                            <TableRow key={job.id}>
                                <TableCell className="font-medium">{job.id}</TableCell>
                                <TableCell className="max-w-[300px] truncate">{job.url}</TableCell>
                                <TableCell>
                                    <Badge
                                        variant={
                                            job.status === 'completed' ? 'default' :
                                                job.status === 'failed' ? 'destructive' : 'secondary'
                                        }
                                    >
                                        {job.status}
                                    </Badge>
                                </TableCell>
                                <TableCell>{job.date}</TableCell>
                                <TableCell>{job.items}</TableCell>
                                <TableCell className="text-right">
                                    <Link href={`/scrape/${job.id}`}>
                                        <Button variant="ghost" size="icon">
                                            <Eye className="h-4 w-4" />
                                        </Button>
                                    </Link>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
