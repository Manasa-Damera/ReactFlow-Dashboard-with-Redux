const express = require('express');
const router = express.Router();
const Flow = require('../models/Flow');

router.get('/', async (req, res) => {
  try {
    const flows = await Flow.find({});
    res.json(flows);
  } catch (err) {
    console.error('Error fetching flows:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const flow = await Flow.findById(req.params.id);
    if (!flow) {
      return res.status(404).json({ error: 'Flow not found' });
    }
    res.json(flow);
  } catch (err) {
    console.error('Error fetching flow:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/', async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({ error: 'Request body is missing or undefined' });
    }
    const { nodes, edges, data } = req.body;
    if (!nodes || !edges || !data) {
      return res.status(400).json({ error: 'Missing required fields: nodes, edges, or data' });
    }
    const id = Date.now();
    const newFlow = new Flow({ id, nodes, edges, data });
    await newFlow.save();
    res.status(201).json(newFlow);
  } catch (err) {
    console.error('Error creating flow:', err);
    res.status(400).json({ error: 'Invalid data', details: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { nodes, edges, data } = req.body;
    const cleanNodes = nodes.map(node => ({
      id: node.id,
      type: node.type,
      position: { x: node.position.x, y: node.position.y },
      data: node.data,
      parentId: node.parentId || null,
      extent: node.extent || null,
      style: node.style || null
    }));
    
    const cleanEdges = edges.map(edge => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      type: edge.type || 'straight',
      animated: edge.animated !== undefined ? edge.animated : true,
      label: edge.label || 'any label',
      style: { stroke: edge.style?.stroke || '#4caf50' },
      markerEnd: {
        markerType: edge.markerEnd?.markerType || 'arrow',
        color: edge.markerEnd?.color || '#4caf50'
      }
    }));

    const updatedFlow = await Flow.findByIdAndUpdate( 
      req.params.id,
      { nodes: cleanNodes, edges: cleanEdges, data },
      { new: true, runValidators: true }
    );
    
    if (!updatedFlow) {
      return res.status(404).json({ error: 'Flow not found' });
    }
    res.json(updatedFlow);
  } catch (err) {
    console.error('Error updating flow:', err);
    res.status(400).json({ error: 'Invalid data', details: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const deletedFlow = await Flow.findByIdAndDelete( id );
    if (!deletedFlow) {
      return res.status(404).json({ error: 'Flow not found' });
    }
    res.json({ message: 'Flow deleted successfully' });
  } catch (err) {
    console.error('Error deleting flow:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;