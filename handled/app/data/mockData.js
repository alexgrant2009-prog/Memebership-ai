export const subscriptions = [
  {
    id: '1',
    name: 'Duolingo Plus',
    price: '$6.99/mo',
    meta: 'Last used 47 days ago',
    status: 'unused',
  },
  {
    id: '2',
    name: 'Peacock',
    price: '$5.99/mo',
    meta: 'Also have Hulu + Live',
    status: 'duplicate',
  },
  {
    id: '3',
    name: 'Adobe CC',
    price: '$54.99/mo',
    meta: 'Used 3x this month',
    status: 'review',
  },
  {
    id: '4',
    name: 'Spotify Family',
    price: '$16.99/mo',
    meta: 'Used daily',
    status: 'keep',
  },
];

export const alerts = {
  urgent: [
    {
      id: '1',
      title: 'State Farm raised rate 22%',
      subtitle: 'Your premium jumped $47/mo — competitors are cheaper',
      primaryAction: 'View script',
      secondaryAction: 'Call script',
      type: 'urgent',
    },
    {
      id: '2',
      title: 'Electric bill due in 3 days',
      subtitle: '$142.50 due May 10th — avoid $15 late fee',
      primaryAction: 'Pay now',
      secondaryAction: 'Set auto-pay',
      type: 'urgent',
    },
  ],
  thisWeek: [
    {
      id: '3',
      title: 'Netflix price increase incoming',
      subtitle: '$3/mo more starting June 1st',
      dot: 'amber',
    },
    {
      id: '4',
      title: 'Amazon Prime renews in 6 days',
      subtitle: '$139 annual charge on May 13th',
      dot: 'blue',
    },
    {
      id: '5',
      title: '$427 saved this month',
      subtitle: 'Cancellations + negotiated bills',
      dot: 'green',
    },
  ],
};

export const chatMessages = [
  {
    id: '1',
    role: 'agent',
    text: "I found a $34 late fee on your Comcast bill. Want me to draft a refund email? You've been a customer 6 years — good shot.",
  },
  {
    id: '2',
    role: 'user',
    text: 'Yes, draft it',
  },
  {
    id: '3',
    role: 'agent',
    text: "Done. Preview: 'Hi Comcast, I noticed a $34 late fee on my March statement. As a 6-year customer...' Send it or edit?",
  },
];

export const actionItems = [
  {
    id: '1',
    icon: 'scissors',
    title: 'Cancel Duolingo Plus',
    subtitle: 'Unused 47 days · saves $6.99/mo',
    actionLabel: 'Cancel',
    actionType: 'cancel',
  },
  {
    id: '2',
    icon: 'phone',
    title: 'Call State Farm',
    subtitle: 'Rate up 22% — script ready',
    actionLabel: 'Call',
    actionType: 'call',
  },
  {
    id: '3',
    icon: 'file-text',
    title: 'Review Comcast bill',
    subtitle: '$34 dispute drafted',
    actionLabel: 'Review',
    actionType: 'review',
  },
];
