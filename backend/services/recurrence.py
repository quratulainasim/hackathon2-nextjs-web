from datetime import datetime, timedelta
from typing import Optional

def calculate_next_due_date(current_due_date: datetime, rule: str) -> Optional[datetime]:
    """
    Calculate the next due date based on the recurrence rule.
    Supported rules: daily, weekly, monthly.
    """
    if not rule:
        return None

    rule = rule.lower()
    if rule == "daily":
        return current_due_date + timedelta(days=1)
    elif rule == "weekly":
        return current_due_date + timedelta(weeks=1)
    elif rule == "monthly":
        # Simple monthly addition (30 days)
        # In a production app, use dateutil.relativedelta for precise months
        return current_due_date + timedelta(days=30)

    return None
