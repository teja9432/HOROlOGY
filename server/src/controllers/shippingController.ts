import { Request, Response } from 'express';

export const checkServiceability = async (req: Request, res: Response) => {
  try {
    const { postalCode, itemsCount } = req.body;
    if (!postalCode) {
      return res.status(400).json({ message: 'Postal code is required.' });
    }

    // Check pincode formatting (e.g. US 5-digit, India 6-digit)
    const sanitizedPin = postalCode.trim();
    const isZip = /^\d{5}(-\d{4})?$/.test(sanitizedPin) || /^\d{6}$/.test(sanitizedPin);
    if (!isZip) {
      return res.status(400).json({ message: 'Please enter a valid numeric postal code.' });
    }

    // Shiprocket mock serviceability check
    // Pincodes ending in '0' are treated as unserviceable in sandbox to allow testing error states
    const pinInt = parseInt(sanitizedPin, 10);
    const isServiceable = pinInt % 10 !== 0;

    if (!isServiceable) {
      return res.status(400).json({
        serviceable: false,
        message: 'Delivery not available for this pincode via Shiprocket logistics.',
      });
    }

    // Simulate shipping estimates & pricing
    const count = itemsCount || 1;
    const estDays = 2 + (pinInt % 3); // 2 to 4 days
    const calculatedTransitFee = 250 * count;

    res.json({
      serviceable: true,
      courierName: 'Shiprocket Armored Air Express',
      transitCharge: calculatedTransitFee,
      estimatedDeliveryDays: estDays,
      remarks: 'Armored transit is complimentary for luxury timepiece editions.',
    });
  } catch (err: any) {
    console.error('Error checking shipping serviceability:', err);
    res.status(500).json({ message: 'Server error retrieving shipping rates.' });
  }
};
