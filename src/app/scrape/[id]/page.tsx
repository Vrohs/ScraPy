'use client';

import { useParams } from 'next/navigation';
import ResultsView from '@/components/results/results-view';

// Mock data for demonstration
const MOCK_DATA = [
    { title: 'Product 1', price: '$19.99', rating: '4.5' },
    { title: 'Product 2', price: '$29.99', rating: '4.0' },
    { title: 'Product 3', price: '$39.99', rating: '5.0' },
    { title: 'Product 4', price: '$49.99', rating: '4.2' },
    { title: 'Product 5', price: '$59.99', rating: '4.8' },
];

export default function JobResultsPage() {
    const params = useParams();
    const id = params.id as string;

    return (
        <div className="space-y-6">
            <div className="flex flex-col space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">Job Results</h1>
                <p className="text-muted-foreground">
                    ID: {id}
                </p>
            </div>

            <ResultsView
                data={MOCK_DATA}
                status="completed"
                jobId={id}
            />
        </div>
    );
}
